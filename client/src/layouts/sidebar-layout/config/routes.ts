import { Braces, ChartSpline, Database, Table } from 'lucide-react'
import React from 'react'

export interface RouteConfig {
  path: string
  label: string
  icon: React.ReactNode
}

export const routes: RouteConfig[] = [
  {
    path: '/connections',
    label: 'Connections',
    icon: React.createElement(Database, { className: 'w-6 h-6' }),
  },
  {
    path: '/queries',
    label: 'Queries',
    icon: React.createElement(Braces, { className: 'w-6 h-6' }),
  },
  {
    path: '/analytics',
    label: 'Analytics',
    icon: React.createElement(ChartSpline, { className: 'w-6 h-6' }),
  },
  {
    path: '/data',
    label: 'Data',
    icon: React.createElement(Table, { className: 'w-6 h-6' }),
  },
]
