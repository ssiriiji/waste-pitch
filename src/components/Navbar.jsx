import { Link, useLocation } from 'react-router-dom'
import { Home, Image, History, LogOut, User, Trash2 } from 'lucide-react'

export default function Navbar({ user, onLogout }) {
  const location = useLocation()

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 font-bold text-lg">
          <Trash2 size={22} />
          <span className="hidden sm:inline">ขยะอัจฉริยะ</span>
        </Link>

        <div className="flex items-center space-x-1">
          <Link to="/" className={`flex items-center space-x-1 px-2 py-2 rounded-lg transition text-sm ${location.pathname === '/' ? 'bg-green-500' : 'hover:bg-green-500'}`}>
            <Home size={18} />
            <span className="hidden sm:inline">หน้าแรก</span>
          </Link>
          <Link to="/classify" className={`flex items-center space-x-1 px-2 py-2 rounded-lg transition text-sm ${location.pathname === '/classify' ? 'bg-green-500' : 'hover:bg-green-500'}`}>
            <Image size={18} />
            <span className="hidden sm:inline">คัดแยก</span>
          </Link>
          <Link to="/history" className={`flex items-center space-x-1 px-2 py-2 rounded-lg transition text-sm ${location.pathname === '/history' ? 'bg-green-500' : 'hover:bg-green-500'}`}>
            <History size={18} />
            <span className="hidden sm:inline">ประวัติ</span>
          </Link>
          <div className="flex items-center space-x-1 px-2 py-2 bg-green-500 rounded-lg text-sm">
            <User size={18} />
            <span className="hidden sm:inline max-w-[80px] truncate">{user.name}</span>
          </div>
          <button onClick={onLogout} className="p-2 hover:bg-green-500 rounded-lg transition">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}
