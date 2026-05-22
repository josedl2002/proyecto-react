// src/hooks/useFetchUsers.ts
import { useQuery } from '@tanstack/react-query'
import type { User } from '@/types/api'

interface UseFetchUsersReturn {
  users: User[]
  loading: boolean
  error: string | null
  refetch: () => void
  isRefetching: boolean
}

export function useFetchUsers(): UseFetchUsersReturn {
  const { 
    data: users = [],        // 🔹 'data' es la propiedad real de useQuery
    isLoading: loading, 
    error, 
    refetch, 
    isRefetching,
    status                   // 🔹 Nuevo: 'success' | 'error' | 'pending'
  } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      console.log('🔄 Fetching users from API...')
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        
        if (!res.ok) {
          console.error('❌ API Error:', res.status, res.statusText)
          throw new Error(`Error ${res.status}: ${res.statusText}`)
        }
        
        const jsonData = await res.json()
        console.log('✅ Users fetched:', jsonData.length)
        return jsonData
      } catch (err) {
        console.error('🔥 Fetch exception:', err)
        throw err
      }
    },
    staleTime: 1000 * 60 * 5,
    retry: 2,
    retryDelay: 1000,
  })

  // 🔹 Debug en consola para ver el estado real
  console.log('📊 useFetchUsers state:', { 
    usersCount: users?.length, 
    loading, 
    status, 
    error: error?.message 
  })

  return { 
    users: users || [],  // 🔹 Fallback seguro
    loading, 
    error: error 
      ? (error instanceof Error ? error.message : String(error)) 
      : null,
    refetch, 
    isRefetching 
  }
}