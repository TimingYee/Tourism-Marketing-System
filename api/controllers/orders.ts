import { Request, Response } from 'express'
import db from '../database'

export const createOrder = (req: Request, res: Response) => {
  const userId = req.user?.id
  const { items } = req.body

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: '订单不能为空' })
  }

  let totalAmount = 0
  const orderItems: any[] = []

  for (const item of items) {
    const getProduct = db.prepare('SELECT * FROM products WHERE id = ?')
    const product = getProduct.get(item.productId)

    if (!product) {
      return res.status(404).json({ success: false, message: `产品 ${item.productId} 不存在` })
    }

    if (product.stock < item.quantity) {
      return res.status(400).json({ success: false, message: `${product.name} 库存不足` })
    }

    orderItems.push({
      productId: item.productId,
      quantity: item.quantity,
      price: product.price
    })
    totalAmount += product.price * item.quantity
  }

  try {
    const insertOrder = db.prepare(`
      INSERT INTO orders (userId, totalAmount, status) VALUES (?, ?, 'pending')
    `)
    const orderResult = insertOrder.run(userId, totalAmount)
    const orderId = orderResult.lastInsertRowid

    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)
    `)

    for (const item of orderItems) {
      insertOrderItem.run(orderId, item.productId, item.quantity, item.price)
      
      const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?')
      updateStock.run(item.quantity, item.productId)
    }

    const clearCart = db.prepare('DELETE FROM carts WHERE userId = ?')
    clearCart.run(userId)

    res.json({ success: true, data: { orderId, totalAmount, status: 'pending' } })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '创建订单失败' })
  }
}

export const getOrders = (req: Request, res: Response) => {
  const userId = req.user?.id
  const role = req.user?.role

  let query = ''
  let params: any[] = []

  if (role === 'admin') {
    query = 'SELECT * FROM orders ORDER BY createdAt DESC'
  } else {
    query = 'SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC'
    params.push(userId)
  }

  const getOrders = db.prepare(query)
  const orders = getOrders.all(params)

  const result = orders.map(order => {
    const getOrderItems = db.prepare('SELECT * FROM order_items WHERE orderId = ?')
    const items = getOrderItems.all(order.id)

    return {
      ...order,
      items
    }
  })

  res.json({ success: true, data: result })
}

export const getOrderById = (req: Request, res: Response) => {
  const { id } = req.params
  const userId = req.user?.id
  const role = req.user?.role

  const getOrder = db.prepare('SELECT * FROM orders WHERE id = ?')
  const order = getOrder.get(id)

  if (!order) {
    return res.status(404).json({ success: false, message: '订单不存在' })
  }

  if (role !== 'admin' && order.userId !== userId) {
    return res.status(403).json({ success: false, message: '无权访问' })
  }

  const getOrderItems = db.prepare('SELECT * FROM order_items WHERE orderId = ?')
  const items = getOrderItems.all(id)

  res.json({ success: true, data: { ...order, items } })
}

export const updateOrderStatus = (req: Request, res: Response) => {
  const { id } = req.params
  const { status } = req.body

  if (!['pending', 'paid', 'cancelled', 'refunded'].includes(status)) {
    return res.status(400).json({ success: false, message: '无效状态' })
  }

  try {
    const updateOrder = db.prepare(`
      UPDATE orders SET status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?
    `)
    updateOrder.run(status, id)

    const getOrder = db.prepare('SELECT * FROM orders WHERE id = ?')
    const order = getOrder.get(id)

    if (status === 'cancelled' || status === 'refunded') {
      const getOrderItems = db.prepare('SELECT * FROM order_items WHERE orderId = ?')
      const items = getOrderItems.all(id)

      const updateStock = db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?')
      for (const item of items) {
        updateStock.run(item.quantity, item.productId)
      }
    }

    res.json({ success: true, data: order })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '更新失败' })
  }
}

export const simulatePayment = (req: Request, res: Response) => {
  const { id } = req.params

  const getOrder = db.prepare('SELECT * FROM orders WHERE id = ?')
  const order = getOrder.get(id)

  if (!order) {
    return res.status(404).json({ success: false, message: '订单不存在' })
  }

  if (order.status !== 'pending') {
    return res.status(400).json({ success: false, message: '订单状态不正确' })
  }

  try {
    const updateOrder = db.prepare(`
      UPDATE orders SET status = 'paid', updatedAt = CURRENT_TIMESTAMP WHERE id = ?
    `)
    updateOrder.run(id)

    res.json({ success: true, message: '支付成功' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '支付失败' })
  }
}
