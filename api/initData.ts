import db from './database'

const products = [
  {
    name: '三亚五日游',
    description: '享受阳光沙滩，体验热带风情，畅游天涯海角。包含往返机票、四星酒店住宿、景点门票。',
    price: 2999,
    stock: 50,
    category: '国内游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sanya%20tropical%20beach%20with%20palm%20trees%20and%20blue%20sky&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20tropical%20resort%20hotel%20with%20swimming%20pool&image_size=landscape_16_9'
    ])
  },
  {
    name: '云南丽江古城深度游',
    description: '漫步古城街巷，感受纳西文化，攀登玉龙雪山。包含全程交通、特色客栈住宿。',
    price: 3580,
    stock: 30,
    category: '国内游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lijiang%20ancient%20town%20with%20traditional%20architecture&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yulong%20snow%20mountain%20with%20beautiful%20scenery&image_size=landscape_16_9'
    ])
  },
  {
    name: '日本东京六日自由行',
    description: '探索现代都市与传统文化的完美融合，参观富士山、浅草寺等著名景点。',
    price: 5999,
    stock: 20,
    category: '出境游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tokyo%20city%20skyline%20with%20tokyo%20tower&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fujisan%20mount%20fuji%20with%20cherry%20blossom&image_size=landscape_16_9'
    ])
  },
  {
    name: '泰国普吉岛度假',
    description: '享受碧海蓝天，体验泰式风情，参加水上活动。包含机票、酒店、早餐。',
    price: 4280,
    stock: 40,
    category: '出境游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=phuket%20beach%20with%20crystal%20clear%20water&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=thai%20temple%20with%20golden%20pagoda&image_size=landscape_16_9'
    ])
  },
  {
    name: '杭州西湖一日游',
    description: '游览西湖十景，品尝杭帮菜，漫步苏堤白堤。包含门票、游船、午餐。',
    price: 299,
    stock: 100,
    category: '周边游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hangzhou%20west%20lake%20with%20traditional%20pagoda&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20traditional%20garden%20with%20lake&image_size=landscape_16_9'
    ])
  },
  {
    name: '新疆伊犁草原之旅',
    description: '穿越那拉提草原，欣赏赛里木湖美景，体验哈萨克族风情。',
    price: 4999,
    stock: 25,
    category: '国内游',
    images: JSON.stringify([
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=xinjiang%20grassland%20with%20mountains%20and%20sheep&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sailimu%20lake%20with%20blue%20water&image_size=landscape_16_9'
    ])
  }
]

const checkProducts = db.prepare('SELECT COUNT(*) as count FROM products')
const result = checkProducts.get()

if (!result || result.count === 0) {
  const insertProduct = db.prepare(`
    INSERT INTO products (name, description, price, stock, category, images) VALUES (?, ?, ?, ?, ?, ?)
  `)
  
  products.forEach((product) => {
    insertProduct.run(product.name, product.description, product.price, product.stock, product.category, product.images)
  })
  console.log('Initial products inserted')
}
