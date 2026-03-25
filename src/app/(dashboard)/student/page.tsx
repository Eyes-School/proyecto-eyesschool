'use client'

import { RoleGuard } from '@/components/RoleGuard'

export default function StudentDashboard() {
  return (
    <RoleGuard allowed={['Estudiante']}>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel del Estudiante</h1>
        <p className="text-gray-600 mt-2">Bienvenido, aquí verás tus calificaciones y horarios.</p>
      </div>
    </RoleGuard>
  )
}
