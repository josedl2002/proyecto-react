import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1>🚀 Bienvenido a React Router</h1>
      <p>Navega sin recargar la página</p>
      <Link 
        to="/usuarios" 
        style={{ 
          display: 'inline-block', marginTop: '1rem', padding: '12px 24px',
          background: '#007bff', color: 'white', borderRadius: '6px', 
          textDecoration: 'none', fontWeight: '600'
        }}
      >
        Ver Usuarios →
      </Link>
    </div>
  )
}