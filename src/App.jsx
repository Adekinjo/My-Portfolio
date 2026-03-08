import { useEffect, useState } from 'react'
import MainLayout from './layout/MainLayout'
import HomePage from './pages/HomePage'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  )
}

export default App
