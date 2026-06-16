import { Request, Response } from 'express'
import db from '../database'

export const getProducts = (req: Request, res: Response) => {
  const { keyword, category, minPrice, maxPrice } = req.query

  let query = 'SELECT * FROM products WHERE 1=1'
  const params: any[] = []

  if (keyword) {
    query += ' AND (name LIKE ? OR description LIKE ?)'
    params.push(`%${keyword}%`, `%${keyword}%`)
  }

  if (category) {
    query += ' AND category = ?'
    params.push(category)
  }

  if (minPrice) {
    query += ' AND price >= ?'
    params.push(minPrice)
  }

  if (maxPrice) {
    query += ' AND price <= ?'
    params.push(maxPrice)
  }

  try {
    const getProducts = db.prepare(query)
    const products = getProducts.all(params)
    res.json({ success: true, data: products })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '数据库错误' })
  }
}

export const getProductById = (req: Request, res: Response) => {
  const { id } = req.params

  const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
  const product = getProduct.get(id)

  if (!product) {
    return res.status(404).json({ success: false, message: '产品不存在' })
  }

  res.json({ success: true, data: product })
}

export const createProduct = (req: Request, res: Response) => {
  const { name, description, price, stock, category, images } = req.body

  if (!name || !price || !stock) {
    return res.status(400).json({ success: false, message: '缺少必要字段' })
  }

  try {
    const insertProduct = db.prepare(`
      INSERT INTO products (name, description, price, stock, category, images) VALUES (?, ?, ?, ?, ?, ?)
    `)
    const result = insertProduct.run(name, description, price, stock, category, JSON.stringify(images || []))

    const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
    const product = getProduct.get(result.lastInsertRowid)

    res.json({ success: true, data: product })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '创建失败' })
  }
}

export const updateProduct = (req: Request, res: Response) => {
  const { id } = req.params
  const { name, description, price, stock, category, images } = req.body

  try {
    const updateProduct = db.prepare(`
      UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category = ?, images = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?
    `)
    updateProduct.run(name, description, price, stock, category, JSON.stringify(images || []), id)

    const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
    const product = getProduct.get(id)

    res.json({ success: true, data: product })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '更新失败' })
  }
}

export const deleteProduct = (req: Request, res: Response) => {
  const { id } = req.params

  try {
    const deleteProduct = db.prepare('DELETE FROM products WHERE id = ?')
    deleteProduct.run(id)
    res.json({ success: true, message: '产品已删除' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '删除失败' })
  }
}
