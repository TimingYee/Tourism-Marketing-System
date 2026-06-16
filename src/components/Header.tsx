import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react'
import { useStore } from '../store/useStore'

export const Header = () => {
  const { user, logout, cart } = useStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search) {
      navigate(`/products?keyword=${search}`)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold">旅游营销系统</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-secondary transition-colors">首页</Link>
            <Link to="/products" className="hover:text-secondary transition-colors">产品列表</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="hover:text-secondary transition-colors">管理后台</Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden sm:flex items-center">
              <input
                type="text"
                placeholder="搜索旅游产品..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-4 py-2 rounded-l-lg text-gray-800 focus:outline-none"
              />
              <button type="submit" className="bg-secondary px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </form>

            <Link to="/cart" className="relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2">
                  <User className="w-6 h-6" />
                  <span className="hidden sm:inline">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="text-sm text-gray-300 hover:text-white">
                  退出
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-secondary px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                登录/注册
              </Link>
            )}

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            <nav className="flex flex-col gap-4 pt-4">
              <Link to="/" className="hover:text-secondary">首页</Link>
              <Link to="/products" className="hover:text-secondary">产品列表</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="hover:text-secondary">管理后台</Link>
              )}
            </nav>
            <form onSubmit={handleSearch} className="mt-4 flex">
              <input
                type="text"
                placeholder="搜索..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-800"
              />
              <button type="submit" className="bg-secondary px-4 py-2 rounded-r-lg">
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  )
}
