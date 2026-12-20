import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './components/protectedRoute/protectedRoute.component'
import { Login } from './components/login/login.component'
import { Dashboard } from './components/dashboard/dashboard.component'
import { Movie } from './components/movie/movie.component'
import { NotFound } from './components/notFound/notFound.component'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/movie/:movieId"
        element={
          <ProtectedRoute>
            <Movie />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <NotFound />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
