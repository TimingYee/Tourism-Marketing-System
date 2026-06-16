import { Request, Response } from 'express'
import db from '../database'

export const getUsers = (req: Request, res: Response) => {
  const getUsers = db.prepare('SELECT id, email, name, phone, role, createdAt FROM users ORDER BY createdAt DESC')
  const users = getUsers.all()
  res.json({ success: true, data: users })
}

export const getUserById = (req: Request, res: Response) => {
  const { id } = req.params

  const getUser = db.prepare('SELECT id, email, name, phone, role, createdAt FROM users WHERE id = ?')
  const user = getUser.get(id)

  if (!user) {
    return res.status(404).json({ success: false, message: '用户不存在' })
  }
  res.json({ success: true, data: user })
}

export const updateUserRole = (req: Request, res: Response) => {
  const { id } = req.params
  const { role } = req.body

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ success: false, message: '无效角色' })
  }

  try {
    const updateUser = db.prepare('UPDATE users SET role = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?')
    updateUser.run(role, id)

    const getUser = db.prepare('SELECT id, email, name, phone, role, createdAt FROM users WHERE id = ?')
    const user = getUser.get(id)

    res.json({ success: true, data: user })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '更新失败' })
  }
}

export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params

  try {
    const deleteUser = db.prepare('DELETE FROM users WHERE id = ?')
    deleteUser.run(id)
    res.json({ success: true, message: '用户已删除' })
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '删除失败' })
  }
}

export const getLogs = (req: Request, res: Response) => {
  const getLogs = db.prepare(`
    SELECT l.*, u.name as adminName FROM logs l
    JOIN users u ON l.adminId = u.id
    ORDER BY l.createdAt DESC
  `)
  const logs = getLogs.all()
  res.json({ success: true, data: logs })
}

export const addLog = (adminId: number, action: string, target: string) => {
  try {
    const insertLog = db.prepare('INSERT INTO logs (adminId, action, target) VALUES (?, ?, ?)')
    insertLog.run(adminId, action, target)
  } catch (_err: unknown) {
    console.log('Failed to add log')
  }
}

export const getDashboardStats = (req: Request, res: Response) => {
  const totalUsers = db.prepare('SELECT COUNT(*) as count FROM users').get().count
  const totalProducts = db.prepare('SELECT COUNT(*) as count FROM products').get().count
  const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get().count
  const totalRevenue = db.prepare('SELECT COALESCE(SUM(totalAmount), 0) as revenue FROM orders WHERE status = "paid"').get().revenue

  res.json({
    success: true,
    data: {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue
    }
  })
}
