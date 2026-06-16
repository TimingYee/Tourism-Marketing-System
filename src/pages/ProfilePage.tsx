import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Calendar, Package, Settings, Edit, X, Check } from 'lucide-react'
import { useStore } from '../store/useStore'
import { authApi, orderApi } from '../api'
import { User as UserType, Order } from '../types'

export const ProfilePage = () => {
  const navigate = useNavigate()
  const { user, logout, setUser } = useStore()
  const [orders, setOrders] = useState<Order[]>([])
  const [editMode, setEditMode] = useState(false)
  const [profile, setProfile] = useState<UserType | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    authApi.getProfile().then((res) => {
      if (res.data.success) {
        setProfile(res.data.data)
        setName(res.data.data.name)
        setPhone(res.data.data.phone || '')
      }
    })

    orderApi.getOrders().then((res) => {
      if (res.data.success) {
        setOrders(res.data.data)
      }
    })
  }, [user, navigate])

  const handleUpdateProfile = async () => {
    try {
      const res = await authApi.updateProfile(name, phone)
      if (res.data.success) {
        setProfile(res.data.data)
        setUser(res.data.data)
        setEditMode(false)
      }
    } catch {
      alert('更新失败')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待支付'
      case 'paid': return '已支付'
      case 'cancelled': return '已取消'
      case 'refunded': return '已退款'
      default: return status
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'paid': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      case 'refunded': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (!user || !profile) {
    return <div className="text-center py-16">加载中...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <User className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
                <p className="text-gray-500">{profile.email}</p>
                <p className="text-sm text-gray-400 mt-1">注册于 {new Date(profile.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="mt-6 space-y-4">
                <button onClick={() => setEditMode(true)} className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>修改资料</span>
                </button>
                <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-red-500">
                  <X className="w-5 h-5" />
                  <span>退出登录</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {editMode ? (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">修改个人资料</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">手机号</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={handleUpdateProfile}
                      className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Check className="w-4 h-4 inline mr-2" />
                      保存
                    </button>
                    <button
                      onClick={() => {
                        setEditMode(false)
                        setName(profile.name)
                        setPhone(profile.phone || '')
                      }}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <X className="w-4 h-4 inline mr-2" />
                      取消
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">个人信息</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">邮箱</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">姓名</p>
                      <p className="font-medium">{profile.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">手机号</p>
                      <p className="font-medium">{profile.phone || '未设置'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">注册时间</p>
                      <p className="font-medium">{new Date(profile.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <button onClick={() => setEditMode(true)} className="flex items-center gap-2 text-primary hover:text-blue-700">
                    <Edit className="w-4 h-4" />
                    <span>编辑资料</span>
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5" />
                <h3 className="text-lg font-semibold">我的订单</h3>
              </div>
              
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">暂无订单</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500">订单号: {order.id}</span>
                        <span className={`text-sm px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">下单时间: {new Date(order.createdAt).toLocaleString()}</span>
                        <span className="font-semibold">¥{order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
