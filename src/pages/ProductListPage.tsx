import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, SlidersHorizontal } from 'lucide-react'
import { useStore } from '../store/useStore'
import { productApi } from '../api'
import { ProductCard } from '../components/ProductCard'

export const ProductListPage = () => {
  const { setProducts, products } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filterOpen, setFilterOpen] = useState(false)

  const keyword = searchParams.get('keyword') || ''
  const category = searchParams.get('category') || ''
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''

  const loadProducts = useCallback(async () => {
    try {
      const res = await productApi.getProducts({
        keyword,
        category: category || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
      })
      if (res.data.success) {
        setProducts(res.data.data)
      }
    } catch (error) {
      console.error('加载产品失败:', error)
    }
  }, [keyword, category, minPrice, maxPrice, setProducts])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const categories = ['全部', '国内游', '出境游', '周边游', '自驾游']

  const handleFilter = () => {
    const params: Record<string, string> = {}
    if (keyword) params.keyword = keyword
    if (category) params.category = category
    if (minPrice) params.minPrice = minPrice
    if (maxPrice) params.maxPrice = maxPrice
    setSearchParams(params)
    setFilterOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">旅游产品</h1>
          <p className="text-gray-500">发现您的完美旅程</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  const newCategory = cat === '全部' ? '' : cat
                  setSearchParams({ ...Object.fromEntries(searchParams), category: newCategory })
                }}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  category === (cat === '全部' ? '' : cat)
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="bg-white p-3 rounded-lg shadow-sm flex items-center gap-2 hover:shadow-md transition-shadow"
          >
            <Filter className="w-5 h-5" />
            <span>筛选</span>
          </button>
        </div>

        {filterOpen && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">价格范围</label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    placeholder="最低价"
                    value={minPrice}
                    onChange={(e) => setSearchParams({ ...Object.fromEntries(searchParams), minPrice: e.target.value })}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <span className="self-center">-</span>
                  <input
                    type="number"
                    placeholder="最高价"
                    value={maxPrice}
                    onChange={(e) => setSearchParams({ ...Object.fromEntries(searchParams), maxPrice: e.target.value })}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <button
                onClick={handleFilter}
                className="self-end bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                应用筛选
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500">共 {products.length} 个产品</p>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <select className="border border-gray-300 rounded-lg px-3 py-1">
              <option>默认排序</option>
              <option>价格从低到高</option>
              <option>价格从高到低</option>
              <option>最新发布</option>
            </select>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">暂无符合条件的产品</p>
          </div>
        )}
      </div>
    </div>
  )
}
