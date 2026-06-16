import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, Plus, Edit, Trash2, X, Check } from 'lucide-react'
import { useStore } from '../store/useStore'
import { productApi, orderApi, adminApi } from '../api'
import { Product, Order, User } from '../types'

type TabType = 'products' | 'orders' | 'users' | 'logs'

export const AdminPage = () => {
  const navigate = useNavigate()
  const { user, logout } = useStore()
  const [activeTab, setActiveTab] = useState<TabType>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [logs, setLogs] = useState<any[]>([])
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    images: ''
  })

  const loadData = useCallback(async () => {
    try {
      if (activeTab === 'products') {
        const res = await productApi.getProducts()
        if (res.data.success) setProducts(res.data.data)
      } else if (activeTab === 'orders') {
        const res = await orderApi.getOrders()
        if (res.data.success) setOrders(res.data.data)
      } else if (activeTab === 'users') {
        const res = await adminApi.getUsers()
        if (res.data.success) setUsers(res.data.data)
      } else if (activeTab === 'logs') {
        const res = await adminApi.getLogs()
        if (res.data.success) setLogs(res.data.data)
      }
    } catch (error) {
      console.error('加载数据失败:', error)
    }
  }, [activeTab])

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/')
      return
    }
    loadData()
  }, [user, navigate, loadData])

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product)
      setProductForm({
        name: product.name,
        description: product.description,
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        images: typeof product.images === 'string' ? product.images : JSON.stringify(product.images)
      })
    } else {
      setEditingProduct(null)
      setProductForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        images: '[""]'
      })
    }
    setShowModal(true)
  }

  const handleSaveProduct = async () => {
    try {
      const data = {
        ...productForm,
        price: Number(productForm.price),
        stock: Number(productForm.stock),
        images: JSON.parse(productForm.images)
      }

      if (editingProduct) {
        await productApi.updateProduct(editingProduct.id, data)
      } else {
        await productApi.createProduct(data)
      }
      setShowModal(false)
      loadData()
    } catch {
      alert('保存失败')
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (confirm('确定删除该产品？')) {
      await productApi.deleteProduct(id)
      loadData()
    }
  }

  const handleUpdateOrderStatus = async (id: number, status: string) => {
    await orderApi.updateOrderStatus(id, status)
    loadData()
  }

  const handleUpdateUserRole = async (id: number, role: string) => {
    await adminApi.updateUserRole(id, role)
    loadData()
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

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-16">无权访问</div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <aside className="w-64 bg-gray-800 text-white min-h-screen">
          <div className="p-6 border-b border-gray-700">
            <h1 className="text-xl font-bold">管理后台</h1>
          </div>
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-primary' : 'hover:bg-gray-700'}`}
            >
              <Package className="w-5 h-5" />
              <span>产品管理</span>
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-primary' : 'hover:bg-gray-700'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>订单管理</span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-primary' : 'hover:bg-gray-700'}`}
            >
              <Users className="w-5 h-5" />
              <span>用户管理</span>
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'logs' ? 'bg-primary' : 'hover:bg-gray-700'}`}
            >
              <FileText className="w-5 h-5" />
              <span>系统日志</span>
            </button>
          </nav>
          <div className="absolute bottom-0 left-0 w-64 p-4 border-t border-gray-700">
            <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors text-red-400">
              <LayoutDashboard className="w-5 h-5" />
              <span>退出登录</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {activeTab === 'products' && '产品管理'}
              {activeTab === 'orders' && '订单管理'}
              {activeTab === 'users' && '用户管理'}
              {activeTab === 'logs' && '系统日志'}
            </h2>
            {activeTab === 'products' && (
              <button
                onClick={() => handleOpenModal()}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                新增产品
              </button>
            )}
          </div>

          {activeTab === 'products' && (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">产品名称</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">分类</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">价格</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">库存</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="px-6 py-4">{product.name}</td>
                      <td className="px-6 py-4">{product.category}</td>
                      <td className="px-6 py-4">¥{product.price.toFixed(2)}</td>
                      <td className="px-6 py-4">{product.stock}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleOpenModal(product)}
                          className="text-primary hover:text-blue-700 mr-3"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">订单号</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">用户ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">金额</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">状态</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">创建时间</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-4">{order.id}</td>
                      <td className="px-6 py-4">{order.userId}</td>
                      <td className="px-6 py-4">¥{order.totalAmount.toFixed(2)}</td>
                      <td className="px-6 py-4">{getStatusText(order.status)}</td>
                      <td className="px-6 py-4">{new Date(order.createdAt).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        {order.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'paid')}
                              className="text-green-500 hover:text-green-700 mr-3"
                            >
                              确认支付
                            </button>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                              className="text-red-500 hover:text-red-700"
                            >
                              取消订单
                            </button>
                          </>
                        )}
                        {order.status === 'paid' && (
                          <button
                            onClick={() => handleUpdateOrderStatus(order.id, 'refunded')}
                            className="text-orange-500 hover:text-orange-700"
                          >
                            退款
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">邮箱</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">姓名</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">角色</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">注册时间</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((userItem) => (
                    <tr key={userItem.id}>
                      <td className="px-6 py-4">{userItem.id}</td>
                      <td className="px-6 py-4">{userItem.email}</td>
                      <td className="px-6 py-4">{userItem.name}</td>
                      <td className="px-6 py-4">{userItem.role}</td>
                      <td className="px-6 py-4">{new Date(userItem.createdAt).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <select
                          value={userItem.role}
                          onChange={(e) => handleUpdateUserRole(userItem.id, e.target.value)}
                          className="border border-gray-300 rounded px-3 py-1"
                        >
                          <option value="user">用户</option>
                          <option value="admin">管理员</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">管理员ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">操作</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">目标</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">时间</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="px-6 py-4">{log.id}</td>
                      <td className="px-6 py-4">{log.adminId}</td>
                      <td className="px-6 py-4">{log.action}</td>
                      <td className="px-6 py-4">{log.target}</td>
                      <td className="px-6 py-4">{new Date(log.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">
                {editingProduct ? '编辑产品' : '新增产品'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">产品名称</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
                <input
                  type="text"
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">价格</label>
                <input
                  type="number"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">库存</label>
                <input
                  type="number"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">描述</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">图片URL（JSON数组）</label>
                <textarea
                  value={productForm.images}
                  onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={2}
                />
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSaveProduct}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
