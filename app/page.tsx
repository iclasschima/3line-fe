'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import MobileHeader from '@/components/MobileHeader'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import UserRoles from '@/components/UserRoles'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const tabs = [
    { value: 'my-details', label: 'My details' },
    { value: 'profile', label: 'Profile' },
    { value: 'password', label: 'Password' },
    { value: 'team', label: 'Team' },
    { value: 'plan', label: 'Plan' },
    { value: 'roles', label: 'Roles' },
    { value: 'notifications', label: 'Notifications' },
    { value: 'integrations', label: 'Integrations' },
    { value: 'api', label: 'API' },
  ]

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <MobileHeader onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
              <p className="text-gray-600">Manage your team and preferences here.</p>
            </div>

            <Tabs defaultValue="roles" className="w-full">
              <TabsList className="w-full overflow-x-auto flex-nowrap mb-8">
                {tabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value} className="whitespace-nowrap flex-shrink-0">
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="roles">
                <UserRoles />
              </TabsContent>

              <TabsContent value="my-details">
                <div className="text-center py-12 text-gray-500">
                  My details content
                </div>
              </TabsContent>

              <TabsContent value="profile">
                <div className="text-center py-12 text-gray-500">
                  Profile content
                </div>
              </TabsContent>

              <TabsContent value="password">
                <div className="text-center py-12 text-gray-500">
                  Password content
                </div>
              </TabsContent>

              <TabsContent value="team">
                <div className="text-center py-12 text-gray-500">
                  Team content
                </div>
              </TabsContent>

              <TabsContent value="plan">
                <div className="text-center py-12 text-gray-500">
                  Plan content
                </div>
              </TabsContent>

              <TabsContent value="notifications">
                <div className="text-center py-12 text-gray-500">
                  Notifications content
                </div>
              </TabsContent>

              <TabsContent value="integrations">
                <div className="text-center py-12 text-gray-500">
                  Integrations content
                </div>
              </TabsContent>

              <TabsContent value="api">
                <div className="text-center py-12 text-gray-500">
                  API content
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
