'use client'

import { RoleGuard } from '@/components/RoleGuard'

export default function ParentsDashboard() {
  return (
    <RoleGuard allowed={['Padre']}>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">Portal para Padres</h1>
        <p className="text-gray-600 mt-2">Bienvenido, mantente al tanto del rendimiento de tu hijo.</p>
      </div>
    </RoleGuard>
  )
}
