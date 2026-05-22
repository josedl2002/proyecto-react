import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query' // 🆕

export default function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  // 🆕 useQuery reemplaza useState + useEffect + fetch manual
  const { 
    data: user, 
    isLoading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['user', id],  // 🆕 Clave con parámetro: se invalida si cambia el ID
    queryFn: async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      if (!res.ok) {
        if (res.status === 404) throw new Error('Usuario no encontrado')
        throw new Error(`Error ${res.status}`)
      }
      return res.json()
    },
    enabled: !!id, // 🆕 Solo ejecuta si hay un ID válido
  })

  // 🛡️ Early returns (igual que antes, pero más limpios)
  if (isLoading) {
    return (
      <div style={{textAlign:'center', marginTop:'4rem'}}>
        <h2>⏳ Cargando perfil...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{textAlign:'center', marginTop:'4rem'}}>
        <h2 style={{color:'#dc3545'}}>❌ {error.message}</h2>
        <button 
          onClick={() => navigate(-1)}
          style={{marginTop:'1rem', padding:'8px 16px', cursor:'pointer'}}
        >
          ← Volver
        </button>
      </div>
    )
  }

  if (!user) return <h2 style={{textAlign:'center', marginTop:'2rem'}}>⚠️ Datos no disponibles</h2>

  // ✅ UI Principal
  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: '1rem', padding: '8px 12px', cursor: 'pointer' }}
      >
        ← Volver
      </button>
      
      <h2>👤 {user.name}</h2>
      
      <div style={{ background:'#f8f9fa', padding:'1rem', borderRadius:'8px', marginTop:'1rem' }}>
        <p><strong>📧 Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></p>
        <p><strong>📞 Teléfono:</strong> {user.phone}</p>
        <p><strong>🌍 Sitio web:</strong> <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
        <p><strong>🏢 Empresa:</strong> {user.company?.name || 'N/A'}</p>
      </div>

      <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid #eee' }} />
      
      {/* 🆕 Botón para forzar recarga */}
      <button 
        onClick={() => refetch()} 
        style={{ marginRight: '1rem', padding: '6px 12px', cursor: 'pointer' }}
      >
        🔄 Actualizar
      </button>
      
      <Link to="/usuarios" style={{ color: '#007bff', textDecoration: 'none' }}>
        ← Volver a la lista
      </Link>
    </div>
  )
}