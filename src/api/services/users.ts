import api from '../axios'
import type { User } from '../types'

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<Record<string, User>>('/users.json')

  return Object.entries(res.data || {}).map(([id, user]) => ({
    ...user,
    id,
  }))
}

export const addUser = async (user: Omit<User, 'id'>) => {
  const res = await api.post<{ name: string }>('/users.json', user)
  return { ...user, id: res.data.name }
}

export const deleteUser = async (id: string) : Promise<string> => {
  await api.delete(`/users/${id}.json`)
  return id
}