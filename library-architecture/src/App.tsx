import { useState } from 'react'
import './App.css'
import { Database, Users, BookOpen, CreditCard, BarChart3, Globe, Shield, Search, FileText, Bell } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Component {
  id: string
  name: string
  description: string
  icon: any
  color: string
  category: 'presentation' | 'business' | 'data' | 'external'
}

function App() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)

  const components: Component[] = [
    {
      id: 'web-interface',
      name: 'Web Interface',
      description: 'User-facing web application for browsing, searching, and managing library resources',
      icon: Globe,
      color: 'bg-blue-500',
      category: 'presentation'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App',
      description: 'Native mobile application for iOS and Android devices',
      icon: Search,
      color: 'bg-blue-400',
      category: 'presentation'
    },
    {
      id: 'user-management',
      name: 'User Management',
      description: 'Handles user registration, authentication, profiles, and permissions',
      icon: Users,
      color: 'bg-green-500',
      category: 'business'
    },
    {
      id: 'catalog-management',
      name: 'Catalog Management',
      description: 'Manages book inventory, metadata, categorization, and search functionality',
      icon: BookOpen,
      color: 'bg-green-600',
      category: 'business'
    },
    {
      id: 'circulation',
      name: 'Circulation Service',
      description: 'Handles book checkouts, returns, renewals, and reservation management',
      icon: CreditCard,
      color: 'bg-green-400',
      category: 'business'
    },
    {
      id: 'notification',
      name: 'Notification Service',
      description: 'Sends email and SMS notifications for due dates, holds, and announcements',
      icon: Bell,
      color: 'bg-green-700',
      category: 'business'
    },
    {
      id: 'reporting',
      name: 'Reporting & Analytics',
      description: 'Generates reports on circulation statistics, user activity, and collection analysis',
      icon: BarChart3,
      color: 'bg-green-300',
      category: 'business'
    },
    {
      id: 'user-db',
      name: 'User Database',
      description: 'Stores user accounts, profiles, borrowing history, and preferences',
      icon: Database,
      color: 'bg-purple-500',
      category: 'data'
    },
    {
      id: 'catalog-db',
      name: 'Catalog Database',
      description: 'Stores book metadata, inventory status, and classification information',
      icon: Database,
      color: 'bg-purple-600',
      category: 'data'
    },
    {
      id: 'transaction-db',
      name: 'Transaction Database',
      description: 'Records all circulation transactions, checkouts, returns, and fines',
      icon: Database,
      color: 'bg-purple-400',
      category: 'data'
    },
    {
      id: 'payment-gateway',
      name: 'Payment Gateway',
      description: 'Processes fine payments and other financial transactions',
      icon: CreditCard,
      color: 'bg-orange-500',
      category: 'external'
    },
    {
      id: 'isbn-api',
      name: 'ISBN/Book API',
      description: 'External API for fetching book metadata and cover images',
      icon: FileText,
      color: 'bg-orange-400',
      category: 'external'
    },
    {
      id: 'auth-service',
      name: 'Authentication Service',
      description: 'Third-party authentication provider (OAuth, SAML)',
      icon: Shield,
      color: 'bg-orange-600',
      category: 'external'
    }
  ]

  const layers = [
    {
      name: 'Presentation Layer',
      category: 'presentation' as const,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      name: 'Business Logic Layer',
      category: 'business' as const,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      name: 'Data Layer',
      category: 'data' as const,
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      name: 'External Services',
      category: 'external' as const,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ]

  const connections = [
    { from: 'web-interface', to: 'user-management' },
    { from: 'web-interface', to: 'catalog-management' },
    { from: 'web-interface', to: 'circulation' },
    { from: 'mobile-app', to: 'user-management' },
    { from: 'mobile-app', to: 'catalog-management' },
    { from: 'mobile-app', to: 'circulation' },
    { from: 'user-management', to: 'user-db' },
    { from: 'user-management', to: 'auth-service' },
    { from: 'catalog-management', to: 'catalog-db' },
    { from: 'catalog-management', to: 'isbn-api' },
    { from: 'circulation', to: 'transaction-db' },
    { from: 'circulation', to: 'notification' },
    { from: 'circulation', to: 'payment-gateway' },
    { from: 'reporting', to: 'user-db' },
    { from: 'reporting', to: 'catalog-db' },
    { from: 'reporting', to: 'transaction-db' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-slate-800 mb-4">
            Library Management System Architecture
          </h1>
          <p className="text-xl text-slate-600">
            Interactive architecture diagram showing system components and their relationships
          </p>
        </div>

        <div className="space-y-6">
          {layers.map((layer) => (
            <div
              key={layer.category}
              className={`${layer.bgColor} ${layer.borderColor} border-2 rounded-xl p-6`}
            >
              <h2 className="text-2xl font-bold text-slate-800 mb-6">{layer.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {components
                  .filter((comp) => comp.category === layer.category)
                  .map((component) => {
                    const Icon = component.icon
                    const isSelected = selectedComponent === component.id
                    const isConnected = selectedComponent
                      ? connections.some(
                          (conn) =>
                            (conn.from === selectedComponent && conn.to === component.id) ||
                            (conn.to === selectedComponent && conn.from === component.id)
                        )
                      : false

                    return (
                      <Card
                        key={component.id}
                        className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                          isSelected
                            ? 'ring-4 ring-slate-800 shadow-xl scale-105'
                            : isConnected
                            ? 'ring-2 ring-yellow-400 shadow-md'
                            : 'hover:scale-102'
                        }`}
                        onClick={() =>
                          setSelectedComponent(
                            selectedComponent === component.id ? null : component.id
                          )
                        }
                      >
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <div className={`${component.color} p-3 rounded-lg`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <CardTitle className="text-lg">{component.name}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-sm leading-relaxed">
                            {component.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>

        {selectedComponent && (
          <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border-2 border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Component Connections</h3>
            <div className="space-y-3">
              {(() => {
                const outgoing = connections.filter((conn) => conn.from === selectedComponent)
                const incoming = connections.filter((conn) => conn.to === selectedComponent)
                
                return (
                  <>
                    {outgoing.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Connects to:</h4>
                        <div className="flex flex-wrap gap-2">
                          {outgoing.map((conn) => {
                            const target = components.find((c) => c.id === conn.to)
                            return (
                              <span
                                key={conn.to}
                                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                              >
                                → {target?.name}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    )}
                    {incoming.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Receives from:</h4>
                        <div className="flex flex-wrap gap-2">
                          {incoming.map((conn) => {
                            const source = components.find((c) => c.id === conn.from)
                            return (
                              <span
                                key={conn.from}
                                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                              >
                                ← {source?.name}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )
              })()}
            </div>
          </div>
        )}

        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border-2 border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Architecture Overview</h3>
          <div className="space-y-4 text-slate-700">
            <p>
              This library management system follows a layered architecture pattern, ensuring separation of concerns and maintainability. The system is divided into four primary layers:
            </p>
            <ul className="space-y-2 ml-6">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-2">•</span>
                <span><strong>Presentation Layer:</strong> User-facing interfaces including web and mobile applications that provide intuitive access to library services.</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-2">•</span>
                <span><strong>Business Logic Layer:</strong> Core services handling user management, catalog operations, circulation workflows, notifications, and analytics.</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 font-bold mr-2">•</span>
                <span><strong>Data Layer:</strong> Databases storing user information, catalog metadata, and transaction records with appropriate data models.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 font-bold mr-2">•</span>
                <span><strong>External Services:</strong> Third-party integrations for authentication, payment processing, and book metadata enrichment.</span>
              </li>
            </ul>
            <p className="mt-4 text-sm text-slate-600 italic">
              Click on any component to see its connections with other parts of the system.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
