import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cartApi, orderApi } from '../api'

export const CartPage = () => {
  const navigate = useNavigate()
  const { cart, setCart, updateCartQuantity, removeFromCart, clearCart, user } = useStore()
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (user) {
      cartApi.getCart().then((res) => {
        if (res.data.success) {
          setCart(res.data.data)
        }
      })
    }
  }, [user, setCart])

  const handleQuantityChange = async (id: number, delta: number) => {
    const item = cart.find((c) => c.id === id)
    if (item) {
      const newQuantity = item.quantity + delta
      if (newQuantity <= 0) {
        await cartApi.deleteCartItem(id)
        removeFromCart(id)
      } else {
        await cartApi.updateCartItem(id, newQuantity)
        updateCartQuantity(id, newQuantity)
      }
    }
  }

  const handleRemoveItem = async (id: number) => {
    await cartApi.deleteCartItem(id)
    removeFromCart(id)
  }

  const handleClearCart = async () => {
    await cartApi.clearCart()
    clearCart()
  }

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    setIsProcessing(true)
    try {
      const items = cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product?.price || 0
      }))

      const totalAmount = cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)

      const res = await orderApi.createOrder(items, totalAmount)
      if (res.data.success) {
        await cartApi.clearCart()
        clearCart()
        alert('订单创建成功！')
        navigate('/profile')
      }
    } catch {
      alert('订单创建失败')
    } finally {
      setIsProcessing(false)
    }
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">请先登录</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            去登录
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">购物车</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">购物车是空的</p>
            <button
              onClick={() => navigate('/products')}
              className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              去购物
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const images = typeof item.product?.images === 'string' ? JSON.parse(item.product.images) : item.product?.images || []
                return (
                  <div key={item.id} className="bg-white rounded-xl shadow-md p-4 flex gap-4">
                    <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={images[0] || 'https://via.placeholder.com/128'}
                        alt={item.product?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{item.product?.name}</h3>
                      <p className="text-secondary font-bold text-xl mb-4">¥{(item.product?.price || 0).toFixed(2)}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="px-4 py-2 hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 min-w-[60px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="px-4 py-2 hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}

              <button
                onClick={handleClearCart}
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                清空购物车
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">订单摘要</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>商品数量</span>
                  <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} 件</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>运费</span>
                  <span>免费</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">总计</span>
                    <span className="text-2xl font-bold text-secondary">¥{totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-secondary text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold mt-6 disabled:opacity-50"
              >
                {isProcessing ? '处理中...' : '结算'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
