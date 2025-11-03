
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import { useAuth } from './hooks/useAuth'
import InfiniteScrollPage from './pages/InfiniteScrollPage'


export default function App(){
const { isAuthenticated } = useAuth()
return (
<Routes>
<Route path="/login" element={<Login />} />
<Route
path="/"
element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />}
/>
<Route path="/infinite" element={isAuthenticated ? <InfiniteScrollPage /> : <Navigate to="/login" replace />} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
)
}