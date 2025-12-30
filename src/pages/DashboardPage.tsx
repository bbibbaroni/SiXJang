import { UserButton, useUser } from '@clerk/clerk-react'

export default function DashboardPage() {
  const { user } = useUser()

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <UserButton />
        </header>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Welcome, {user?.firstName || user?.username}!</h2>
          <p className="text-gray-600">
            You are successfully signed in with Clerk.
          </p>
          <div className="mt-4">
            <p className="text-sm text-gray-500">Email: {user?.primaryEmailAddress?.emailAddress}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
