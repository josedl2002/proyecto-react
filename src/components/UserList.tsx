import { Link } from 'react-router-dom'
import type { User } from '@/types/api'
import { useUserMutations } from '@/hooks/useUserMutations'

export default function UserList({ users }: { users: User[] }) {
  const { deleteUser } = useUserMutations()

  if (!users.length) return <p className="text-center text-gray-500 py-8">No hay usuarios registrados</p>

  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <li key={user.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">{user.name.charAt(0)}</div>
            <div>
              <Link to={`/usuarios/${user.id}`} className="font-semibold text-gray-900 hover:text-blue-600">{user.name}</Link>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={() => { if (confirm('¿Eliminar?')) deleteUser.mutate(user.id) }}
            disabled={deleteUser.isPending}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
          >
            🗑️
          </button>
        </li>
      ))}
    </ul>
  )
}