import { Request, Response } from 'express'
import db from '../database'

export const getCart = (req: Request, res: Response) => {
  const userId = req.user?.id

  const getCartItems = db.prepare(`
    SELECT c.*, p.name, p.price, p.images FROM carts c
    JOIN products p ON c.productId = p.id
    WHERE c.userId = ?
  `)
  const items = getCartItems.all(userId)

  res.json({ success: true, data: items })
}

export const addToCart = (req: Request, res: Response) => {
  const userId = req.user?.id
  const { productId, quantity } = req.body

  const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
  const product = getProduct.get(productId)

  if (!product) {
    return res.status(404).json({ success: false, message: '产品不存在' })
  }

  if (product.stock < quantity) {
    return res.status(400).json({ success: false, message: '库存不足' })
  }

  const getCartItem = db.prepare('SELECT * FROM carts WHERE userId = ? AND productId = ?')
  const existingItem = getCartItem.get(userId, productId)

  try {
    if (existingItem) {
      const updateCart = db.prepare('UPDATE carts SET quantity = quantity + ? WHERE userId = ? AND productId = ?')
      updateCart.run(quantity, userId, productId)
    } else {
      const insertCart = db.prepare('INSERT INTO carts (userId, productId, quantity) VALUES (?, ?, ?)')
      insertCart.run(userId, productId, quantity)
    }

    res.json({ success: true, message: '已添加到购物车' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '添加失败' })
  }
}

export const updateCartItem = (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params
  const { quantity } = req.body

  const getCartItem = db.prepare('SELECT * FROM carts WHERE id = ? AND userId = ?')
  const cartItem = getCartItem.get(id, userId)

  if (!cartItem) {
    return res.status(404).json({ success: false, message: '购物车项目不存在' })
  }

  const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
  const product = getProduct.get(cartItem.productId)

  if (product.stock < quantity) {
    return res.status(400).json({ success: false, message: '库存不足' })
  }

  try {
    const updateCart = db.prepare('UPDATE carts SET quantity = ? WHERE id = ?')
    updateCart.run(quantity, id)
    res.json({ success: true, message: '更新成功' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '更新失败' })
  }
}

export const removeCartItem = (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params

  try {
    const deleteCartItem = db.prepare('DELETE FROM carts WHERE id = ? AND userId = ?')
    deleteCartItem.run(id, userId)
    res.json({ success: true, message: '已移除' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '移除失败' })
  }
}

export const clearCart = (req: Request, res: Response) => {
  const userId = req.user?.id

  try {
    const clearCart = db.prepare('DELETE FROM carts WHERE userId = ?')
    clearCart.run(userId)
    res.json({ success: true, message: '购物车已清空' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '清空失败' })
  }
}
