// src/pages/UsersPage.tsx
import { useState } from 'react'
import { useFetchUsers } from '@/hooks/useFetchUsers'
import SearchBar from '@/components/SearchBar'
import UserList from '@/components/UserList'
import UserForm from '@/components/UserForm'

export default function UsersPage() {
  // ✅ Solo usamos los datos de la query, NADA de useState para la lista
  const { users, loading, error, refetch } = useFetchUsers()
  const [busqueda, setBusqueda] = useState('')

  if (loading) return <div className="py-10 text-center">⏳ Cargando...</div>
  if (error) return <div className="py-10 text-center text-red-600">❌ {error.message}</div>

  const filtrados = users?.filter((u) =>
    u.name.toLowerCase().includes(busqueda.toLowerCase())
  ) || []

  return (
    <div className="space-y-8">
      <UserForm />
      <hr className="border-gray-200" />
      <SearchBar value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      <UserList users={filtrados} />
    </div>
  )
}