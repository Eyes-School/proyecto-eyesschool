'use client'

import { useEffect, useState } from 'react'
import { createClient } from '../services/supabase/client'

export type Rol = 'Administrador' | 'Profesor' | 'Estudiante' | 'Padre' | null

/**
 * Hook para obtener el rol del usuario autenticado en componentes de cliente.
 * Utiliza el cliente de Supabase (SSR) para consultar la tabla 'usuario'.
 */
export function useRole() {
  const supabase = createClient()
  const [rol, setRol] = useState<Rol>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchRol() {
      try {
        setLoading(true)
        
        // 1. Obtener el usuario autenticado
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        
        if (authError || !user) {
          setRol(null)
          return
        }

        // 2. Consultar la tabla 'usuario' vinculando por el correo electrónico
        // Si tienes idUsuario en los metadatos, podrías usar: .eq('idUsuario', user.user_metadata.idUsuario)
        const { data, error: dbError } = await supabase
          .from('usuario')
          .select('roles(nombreRol)')
          .eq('correo', user.email)
          .single()

        if (dbError) {
          console.error("Error al obtener el rol:", dbError.message)
          setError(dbError.message)
          setRol(null)
        } else {
          const nombreRol = (data?.roles as any)?.nombreRol
          setRol(nombreRol as Rol ?? null)
        }
      } catch (err: any) {
        console.error("Error en useRole:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRol()
  }, []) // Solo se ejecuta al montar el componente

  return { rol, loading, error }
}
