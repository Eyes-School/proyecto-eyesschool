'use client'

import { useRole } from '@/hooks/useRole'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

type Props = {
  allowed: ('Administrador' | 'Profesor' | 'Estudiante' | 'Padre')[]
  children: React.ReactNode
}

/**
 * Componente que protege elementos de la UI en el cliente.
 * Redirige si el usuario no tiene los permisos necesarios.
 */
export function RoleGuard({ allowed, children }: Props) {
  const { rol, loading } = useRole()
  const router = useRouter()

  useEffect(() => {
    // Si terminó de cargar y el rol no está en los permitidos, redirigir
    if (!loading && rol && !allowed.includes(rol)) {
      router.replace('/no-autorizado')
    }
  }, [rol, loading, allowed, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <p className="text-sm text-slate-500 animate-pulse">Cargando...</p>
      </div>
    )
  }

  // Si no hay rol o no está permitido, no renderizar nada (mientras se procesa la redirección)
  if (!rol || !allowed.includes(rol)) {
    return null
  }

  return <>{children}</>
}
