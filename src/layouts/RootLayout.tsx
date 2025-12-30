import { Outlet } from 'react-router-dom'

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-blue-600 text-white shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold">SiXJang</h1>
        </nav>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 SiXJang</p>
        </div>
      </footer>
    </div>
  )
}
