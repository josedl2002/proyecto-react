import { useState } from 'react'
//import 'src/App.css'

function App() {
  // 1️⃣ Estado local: variable + función para actualizarla
  const [contar, setContar] = useState(0)

  // 2️⃣ Evento que modifica el estado
  const incrementar = () => setContar(prev => prev + 1)

  // 3️⃣ JSX: parece HTML, pero es JavaScript
  return (
    <div className="app">
      <h1>¡Hola React! 👋</h1>
      <p>Botón clickeado <strong>{contar}</strong> veces.</p>
      
      <button onClick={incrementar}>
        Sumar 1
      </button>

      {/* Renderizado condicional */}
      {contar > 5 && <p style={{ color: 'green' }}>🔥 ¡Llevas ritmo!</p>}
    </div>
  )
}

export default App