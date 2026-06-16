import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../database'

const JWT_SECRET = process.env.JWT_SECRET || 'tourism_secret_key'

export const register = (req: Request, res: Response) => {
  const { email, password, name, phone } = req.body

  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: '缺少必要字段' })
  }

  try {
    const hashedPassword = bcrypt.hashSync(password, 10)
    
    const insertUser = db.prepare(`
      INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)
    `)
    
    try {
      const result = insertUser.run(email, hashedPassword, name, phone)
      const token = jwt.sign({ id: result.lastInsertRowid, email, role: 'user' }, JWT_SECRET, { expiresIn: '1h' })

      res.json({
        success: true,
        data: {
          user: { id: result.lastInsertRowid, email, name, phone, role: 'user' },
          token
        }
      })
    } catch (_err: unknown) {
      res.status(400).json({ success: false, message: '邮箱已存在' })
    }
  } catch (_err: unknown) {
    res.status(500).json({ success: false, message: '密码加密失败' })
  }
}

export const login = (req: Request, res: Response) => {
  const { email, password } = req.body

  const getUser = db.prepare('SELECT * FROM users WHERE email = ?')
  const user = getUser.get(email)

  if (!user) {
    return res.status(401).json({ success: false, message: '账号或密码错误' })
  }

  const isMatch = bcrypt.compareSync(password, user.password)
  
  if (!isMatch) {
    return res.status(401).json({ success: false, message: '账号或密码错误' })
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1h' })

  res.json({
    success: true,
    data: {
      user: { id: user.id, email: user.email, name: user.name, phone: user.phone, role: user.role },
      token
    }
  })
}

export const getProfile = (req: Request, res: Response) => {
  const userId = req.user?.id

  const getUser = db.prepare('SELECT id, email, name, phone, role, createdAt FROM users WHERE id = ?')
  const user = getUser.get(userId)

  if (!user) {
    return res.status(404).json({ success: false, message: '用户不存在' })
  }

  res.json({ success: true, data: user })
}

export const updateProfile = (req: Request, res: Response) => {
  const userId = req.user?.id
  const { name, phone } = req.body

  const updateUser = db.prepare(`
    UPDATE users SET name = ?, phone = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?
  `)
  updateUser.run(name, phone, userId)

  const getUser = db.prepare('SELECT id, email, name, phone, role, createdAt FROM users WHERE id = ?')
  const user = getUser.get(userId)

  res.json({ success: true, data: user })
}
