'use client'

import { RoleGuard } from '@/components/RoleGuard'

export default function AdminDashboard() {
  return (
    <RoleGuard allowed={['Administrador']}>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de Administrador</h1>
        <p className="text-gray-600 mt-2">Bienvenido, tienes acceso total al sistema.</p>
      </div>
    </RoleGuard>
  )
}
