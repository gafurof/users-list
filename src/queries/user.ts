import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { getUsers, addUser, deleteUser } from "../api/services/users";
import type { User } from "../api/types";

export const useUsers = () => {
  return useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: getUsers,
  });
};

export const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addUser,

    onMutate: async (newUser: Omit<User, "id">) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previousUsers = queryClient.getQueryData<User[]>(["users"]) || [];

      queryClient.setQueryData<User[]>(["users"], (old = []) => [
        ...old,
        {
          ...newUser,
          id: "temp-" + Date.now(),
        },
      ]);

      return { previousUsers };
    },

    onError: (_err, _newUser, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(["users"], context.previousUsers);
      }
    },

    onSuccess: (createdUser: User) => {
      queryClient.setQueryData<User[]>(["users"], (old = []) => {
        const filtered = old.filter(
          (u) => !u.id.toString().startsWith("temp-"),
        );
        return [...filtered, createdUser];
      });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ["users"] });

      const previousUsers = queryClient.getQueryData<User[]>(["users"]) || [];

      queryClient.setQueryData<User[]>(["users"], (old = []) =>
        old.filter((user) => user.id !== id),
      );

      return { previousUsers };
    },

    onError: (_err, _id, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(["users"], context.previousUsers);
      }
    },
  });
};
