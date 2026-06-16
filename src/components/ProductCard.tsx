import { Link } from 'react-router-dom'
import { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images
  const firstImage = images[0] || 'https://via.placeholder.com/300x200'

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/products/${product.id}`}>
        <div className="aspect-[3/2] overflow-hidden">
          <img
            src={firstImage}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
            {product.category}
          </span>
          <span className="text-gray-400 text-xs">库存: {product.stock}</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 truncate">
          <Link to={`/products/${product.id}`} className="text-gray-800 hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-secondary font-bold text-xl">¥{product.price.toFixed(2)}</span>
          <Link
            to={`/products/${product.id}`}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            查看详情
          </Link>
        </div>
      </div>
    </div>
  )
}
