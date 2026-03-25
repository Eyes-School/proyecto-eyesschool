import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const RUTAS_PROTEGIDAS: Record<string, string[]> = {
  '/admin': ['Administrador'],
  '/teacher': ['Profesor', 'Administrador'],
  '/student': ['Estudiante'],
  '/parents': ['Padre'],
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname
  const route = Object.keys(RUTAS_PROTEGIDAS).find(r => path.startsWith(r))
  const rolesPermitidos = route ? RUTAS_PROTEGIDAS[route] : null

  if (rolesPermitidos) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }

    // Consultar el rol del usuario en la tabla "usuario"
    const { data: userData } = await supabase
      .from('usuario')
      .select('roles(nombreRol)')
      .eq('idUsuario_uuid', user.id)
      .single()

    const rol = (userData?.roles as any)?.nombreRol

    if (!rol || !rolesPermitidos.includes(rol)) {
      const url = request.nextUrl.clone()
      url.pathname = '/no-autorizado'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
