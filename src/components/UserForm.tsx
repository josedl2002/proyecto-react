import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useUserMutations } from '@/hooks/useUserMutations'

// ✅ 1. El schema debe coincidir con los campos que tu formulario muestra
const userSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  username: z.string().min(3, 'Usuario muy corto'),
})

type UserFormValues = z.infer<typeof userSchema>

export default function UserForm() {
  // ✅ 2. Conectamos el hook de mutaciones
  const { createUser } = useUserMutations()
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting }, 
    reset,
    setError 
  } = useForm<UserFormValues>({ 
    resolver: zodResolver(userSchema),
    mode: 'onBlur' // Valida al salir del campo para mejor UX
  })

  // ✅ 3. Esta función SOLO se ejecuta si Zod pasa la validación
  const onSubmit = async (data: UserFormValues) => {
  console.log('🚀 Validación OK. Enviando a Laravel:', data)

  try {
    // 🔗 AQUÍ ESTÁ LA CONEXIÓN REAL CON EL BACKEND
    await createUser.mutateAsync({
      ...data,
      phone: '',
      website: '',
      company: { name: '', catchPhrase: '', bs: '' },
      address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } }
    })
    
    console.log('✅ Usuario creado en PostgreSQL')
    reset() // Limpia el formulario tras éxito
  } catch (error: any) {
    console.error('❌ Error de red o validación backend:', error)
    
    // 🎯 Si Laravel devuelve 422, mapeamos los errores al formulario
    if (error.response?.status === 422) {
      const laravelErrors = error.response.data.errors
      Object.entries(laravelErrors).forEach(([field, messages]) => {
        setError(field as keyof UserFormValues, {
          type: 'server',
          message: Array.isArray(messages) ? messages[0] : String(messages)
        })
      })
    }
  }
}

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
          <input 
            {...register('name')} 
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Juan Pérez" 
          />
          {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
          <input 
            {...register('username')} 
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="@usuario" 
          />
          {errors.username && <p className="text-red-600 text-xs mt-1">{errors.username.message}</p>}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input 
          {...register('email')} 
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
          placeholder="juan@ejemplo.com" 
        />
        {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
      </div>

      {/* ✅ CRÍTICO: type="submit" + deshabilitado mientras carga */}
      <button 
        type="submit" 
        disabled={isSubmitting || createUser.isPending} 
        className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
      >
        {createUser.isPending ? '⏳ Guardando...' : '✨ Crear Usuario'}
      </button>

      {/* Feedback de error de mutación */}
      {createUser.error && (
        <p className="text-red-600 text-sm mt-2 bg-red-50 p-2 rounded">
          ❌ {createUser.error.message}
        </p>
      )}
    </form>
  )
}