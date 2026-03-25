'use client'

import { RoleGuard } from '@/components/RoleGuard'

export default function TeacherDashboard() {
  return (
    <RoleGuard allowed={['Profesor', 'Administrador']}>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel del Profesor</h1>
        <p className="text-gray-600 mt-2">Bienvenido, aquí gestionarás asistencia y notas.</p>
      </div>
    </RoleGuard>
  )
}
