import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Star, Users, MapPin } from 'lucide-react'
import { useStore } from '../store/useStore'
import { productApi } from '../api'
import { ProductCard } from '../components/ProductCard'

export const HomePage = () => {
  const { setProducts, products } = useStore()
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    productApi.getProducts().then((res) => {
      if (res.data.success) {
        setProducts(res.data.data)
      }
    })
  }, [setProducts])

  const slides = [
    {
      title: '探索美丽风景',
      subtitle: '发现世界的美好',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20tropical%20beach%20with%20palm%20trees%20and%20turquoise%20water&image_size=landscape_16_9'
    },
    {
      title: '文化之旅',
      subtitle: '体验不同文化的魅力',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20temple%20in%20asia%20with%20beautiful%20architecture&image_size=landscape_16_9'
    },
    {
      title: '冒险之旅',
      subtitle: '挑战自我，超越极限',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mountain%20adventure%20hiking%20with%20beautiful%20scenery&image_size=landscape_16_9'
    }
  ]

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const categories = ['全部', '国内游', '出境游', '周边游', '自驾游']
  const popularProducts = products.slice(0, 6)

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
            </div>
          ))}
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            {slides[currentSlide].subtitle}
          </p>
          <Link
            to="/products"
            className="w-fit bg-secondary text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
          >
            立即探索
          </Link>
        </div>

        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">热门目的地</h3>
              <p className="text-gray-500 text-sm mt-1">覆盖全球景点</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg">优质服务</h3>
              <p className="text-gray-500 text-sm mt-1">专业团队保障</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg">百万用户</h3>
              <p className="text-gray-500 text-sm mt-1">信赖之选</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg">高评分</h3>
              <p className="text-gray-500 text-sm mt-1">用户好评如潮</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">热门推荐</h2>
              <p className="text-gray-500 mt-1">精选优质旅游产品</p>
            </div>
            <Link to="/products" className="text-primary hover:text-blue-700 flex items-center gap-1">
              查看更多 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow whitespace-nowrap"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
