import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, Star, Minus, Plus, MapPin, Calendar } from 'lucide-react'
import { useStore } from '../store/useStore'
import { productApi, cartApi } from '../api'
import { Product } from '../types'

export const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, addToCart, setCart } = useStore()
  const [product, setProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [currentImage, setCurrentImage] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    if (id) {
      productApi.getProduct(Number(id)).then((res) => {
        if (res.data.success) {
          setProduct(res.data.data)
        } else {
          setError('产品不存在')
        }
      })
    }
  }, [id])

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    try {
      const res = await cartApi.addToCart(product!.id, quantity)
      if (res.data.success) {
        addToCart({
          id: res.data.data.id,
          userId: user.id,
          productId: product!.id,
          quantity,
          product
        })
        alert('已加入购物车')
      }
    } catch {
      alert('添加失败')
    }
  }

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    try {
      await cartApi.addToCart(product!.id, quantity)
      const cartRes = await cartApi.getCart()
      if (cartRes.data.success) {
        setCart(cartRes.data.data)
        navigate('/cart')
      }
    } catch {
      alert('操作失败')
    }
  }

  if (error) {
    return <div className="text-center py-16">{error}</div>
  }

  if (!product) {
    return <div className="text-center py-16">加载中...</div>
  }

  const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-md">
              <img
                src={images[currentImage] || 'https://via.placeholder.com/600'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    index === currentImage ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-800 mt-4">{product.name}</h1>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-gray-600">4.9</span>
                  <span className="text-gray-400">(128条评价)</span>
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-secondary">¥{product.price.toFixed(2)}</span>
              <span className="text-gray-400">/人</span>
            </div>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>目的地</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>随时出发</span>
              </div>
              <span>库存: {product.stock} 人</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-medium">数量:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                加入购物车
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-secondary text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                立即购买
              </button>
            </div>

            <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
              <Heart className="w-5 h-5" />
              收藏产品
            </button>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-xl font-bold mb-6">产品详情</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
            <h3 className="text-lg font-semibold mt-6 mb-4">行程安排</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• 第一天：抵达目的地，入住酒店</li>
              <li>• 第二天：游览著名景点</li>
              <li>• 第三天：自由活动</li>
              <li>• 第四天：返程</li>
            </ul>
            <h3 className="text-lg font-semibold mt-6 mb-4">费用包含</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• 往返机票</li>
              <li>• 酒店住宿</li>
              <li>• 每日早餐</li>
              <li>• 景点门票</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
