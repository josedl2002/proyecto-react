import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { User } from '@/types/api'

export function useUserMutations() {
  const queryClient = useQueryClient()

  const createUser = useMutation({
    mutationFn: async (newUser: Partial<User>) => {
      const { data } = await api.post<User>('/users', newUser)
      return data
    },
    onSuccess: (newUser) => {
      console.log('✅ Usuario creado. Actualizando caché...')
      
      // 1️⃣ Actualización inmediata (UI instantánea)
      queryClient.setQueryData<User[]>(['users'], (old = []) => [newUser, ...old])
      
      // 2️⃣ Refetch en segundo plano (sincroniza con BD real)
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const updateUser = useMutation({
    mutationFn: async (user: Partial<User> & { id: number }) => {
      const { id, ...rest } = user
      const { data } = await api.put<User>(`/users/${id}`, rest)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const deleteUser = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/users/${id}`)
      return id
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  return { createUser, updateUser, deleteUser }
}