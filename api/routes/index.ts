import { Router } from 'express'
import * as authController from '../controllers/auth'
import * as productController from '../controllers/products'
import * as orderController from '../controllers/orders'
import * as cartController from '../controllers/carts'
import * as adminController from '../controllers/admin'
import { authenticateToken, requireAdmin } from '../middleware/auth'

const router = Router()

router.post('/auth/register', authController.register)
router.post('/auth/login', authController.login)
router.get('/auth/me', authenticateToken, authController.getProfile)
router.put('/auth/me', authenticateToken, authController.updateProfile)

router.get('/products', productController.getProducts)
router.get('/products/:id', productController.getProductById)
router.post('/products', authenticateToken, requireAdmin, productController.createProduct)
router.put('/products/:id', authenticateToken, requireAdmin, productController.updateProduct)
router.delete('/products/:id', authenticateToken, requireAdmin, productController.deleteProduct)

router.get('/orders', authenticateToken, orderController.getOrders)
router.get('/orders/:id', authenticateToken, orderController.getOrderById)
router.post('/orders', authenticateToken, orderController.createOrder)
router.put('/orders/:id', authenticateToken, orderController.updateOrderStatus)

router.get('/cart', authenticateToken, cartController.getCart)
router.post('/cart', authenticateToken, cartController.addToCart)
router.put('/cart/:id', authenticateToken, cartController.updateCartItem)
router.delete('/cart/:id', authenticateToken, cartController.removeCartItem)
router.delete('/cart', authenticateToken, cartController.clearCart)

router.get('/admin/logs', authenticateToken, requireAdmin, adminController.getLogs)
router.get('/admin/users', authenticateToken, requireAdmin, adminController.getUsers)
router.put('/admin/users/:id', authenticateToken, requireAdmin, adminController.updateUserRole)

export default router
