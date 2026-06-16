
# 旅游营销系统 (Tourism Marketing System)

基于前后端分离架构的旅游营销系统，提供旅游产品展示、购买、订单管理等核心功能。

## 📋 功能特性

### 用户功能
- ✅ 用户注册与登录（JWT认证）
- ✅ 个人信息管理
- ✅ 旅游产品浏览与搜索
- ✅ 产品分类筛选
- ✅ 购物车管理
- ✅ 订单创建与查询

### 管理员功能
- ✅ 产品管理（增删改查）
- ✅ 用户管理
- ✅ 订单管理
- ✅ 操作日志查看
- ✅ 数据统计仪表盘

## 🛠️ 技术栈

### 前端
| 技术 | 版本 | 说明 |
|------|------|------|
| React | 18.2.0 | 前端框架 |
| TypeScript | 5.1.6 | 类型安全 |
| Vite | 4.4.0 | 构建工具 |
| React Router DOM | 6.14.0 | 路由管理 |
| Zustand | 4.3.9 | 状态管理 |
| Tailwind CSS | 3.3.3 | 样式框架 |
| Lucide React | 0.263.0 | UI图标 |
| Axios | 1.4.0 | HTTP客户端 |

### 后端
| 技术 | 版本 | 说明 |
|------|------|------|
| Node.js | 16+ | 运行环境 |
| Express | 4.18.2 | Web框架 |
| TypeScript | 5.1.6 | 类型安全 |
| SQLite | 3.x | 数据库 |
| better-sqlite3 | 12.10.0 | SQLite驱动 |
| JWT | 9.0.1 | 身份认证 |
| bcryptjs | 2.4.3 | 密码加密 |
| CORS | 2.8.6 | 跨域处理 |

## 📁 项目结构

```
Tourism Marketing System/
├── api/                      # 后端代码
│   ├── controllers/          # 控制器
│   │   ├── admin.ts         # 管理员功能
│   │   ├── auth.ts          # 认证功能
│   │   ├── carts.ts         # 购物车功能
│   │   ├── orders.ts        # 订单功能
│   │   └── products.ts      # 产品功能
│   ├── middleware/          # 中间件
│   │   └── auth.ts          # 认证中间件
│   ├── routes/              # 路由配置
│   │   └── index.ts         # 路由入口
│   ├── database.ts          # 数据库初始化
│   ├── initData.ts          # 初始数据
│   └── server.ts            # 服务器入口
├── src/                      # 前端代码
│   ├── api/                 # API封装
│   │   └── index.ts         # API接口
│   ├── components/          # 公共组件
│   │   ├── Footer.tsx       # 页脚
│   │   ├── Header.tsx       # 头部导航
│   │   └── ProductCard.tsx  # 产品卡片
│   ├── pages/               # 页面组件
│   │   ├── AdminPage.tsx    # 管理后台
│   │   ├── CartPage.tsx     # 购物车页面
│   │   ├── HomePage.tsx     # 首页
│   │   ├── LoginPage.tsx    # 登录页面
│   │   ├── ProductDetailPage.tsx  # 产品详情
│   │   ├── ProductListPage.tsx    # 产品列表
│   │   ├── ProfilePage.tsx  # 个人中心
│   │   └── RegisterPage.tsx # 注册页面
│   ├── store/               # 状态管理
│   │   └── useStore.ts      # Zustand store
│   ├── types/               # 类型定义
│   │   └── index.ts         # TypeScript类型
│   ├── App.tsx              # 应用入口
│   ├── index.css            # 全局样式
│   └── main.tsx             # React入口
├── database.sqlite          # SQLite数据库文件
├── index.html               # HTML模板
├── package.json             # 项目配置
├── tailwind.config.js       # Tailwind配置
├── tsconfig.json            # TypeScript配置
└── vite.config.ts           # Vite配置
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.x
- npm >= 8.x

### 安装依赖

```bash
npm install
```

### 启动开发服务器

**方式一：同时启动前后端（推荐使用两个终端）**

终端1 - 启动后端服务：
```bash
npm run server
```
后端服务运行在 http://localhost:5000

终端2 - 启动前端开发服务器：
```bash
npm run dev
```
前端服务运行在 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

## 🔐 默认账号

系统启动时会自动创建默认管理员账号：

| 角色 | 邮箱 | 密码 |
|------|------|------|
| 管理员 | admin@tourism.com | admin123 |

## 📡 API 接口

### 认证接口
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/register | 用户注册 |
| POST | /api/auth/login | 用户登录 |
| GET | /api/auth/me | 获取用户信息 |
| PUT | /api/auth/me | 更新用户信息 |

### 产品接口
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/products | 获取产品列表 |
| GET | /api/products/:id | 获取产品详情 |
| POST | /api/products | 创建产品（管理员） |
| PUT | /api/products/:id | 更新产品（管理员） |
| DELETE | /api/products/:id | 删除产品（管理员） |

### 订单接口
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/orders | 获取订单列表 |
| GET | /api/orders/:id | 获取订单详情 |
| POST | /api/orders | 创建订单 |
| PUT | /api/orders/:id | 更新订单状态 |

### 购物车接口
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/cart | 获取购物车 |
| POST | /api/cart | 添加商品 |
| PUT | /api/cart/:id | 更新数量 |
| DELETE | /api/cart/:id | 删除商品 |
| DELETE | /api/cart | 清空购物车 |

### 管理员接口
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/admin/logs | 获取操作日志 |
| GET | /api/admin/users | 获取用户列表 |
| PUT | /api/admin/users/:id | 更新用户角色 |

## 🗄️ 数据库设计

### 数据表清单

| 表名 | 说明 |
|------|------|
| users | 用户信息 |
| products | 产品信息 |
| orders | 订单信息 |
| order_items | 订单项 |
| carts | 购物车 |
| logs | 操作日志 |

### 表关系图

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    users    │       │  products   │       │    logs     │
│             │       │             │       │             │
│  id (PK)    │───────│  id (PK)    │───────│  adminId    │
└─────────────┘       └─────────────┘       └─────────────┘
       │                  │
       │                  │
       ▼                  ▼
┌─────────────┐       ┌─────────────┐
│   orders    │───────│order_items │
│             │       │             │
│  userId     │       │  orderId    │
└─────────────┘       │  productId  │
       │              └─────────────┘
       ▼
┌─────────────┐
│    carts    │
│             │
│  userId     │
│  productId  │
└─────────────┘
```

## 📖 使用说明

### 用户流程

1. **浏览首页** - 查看轮播图和热门产品推荐
2. **浏览产品** - 进入产品列表页，使用筛选器查找产品
3. **查看详情** - 点击产品卡片查看详细信息
4. **加入购物车** - 选择数量并加入购物车
5. **登录/注册** - 结算前需要登录账号
6. **结算订单** - 在购物车页面确认订单并提交

### 管理员流程

1. **登录系统** - 使用管理员账号登录
2. **查看仪表盘** - 查看统计数据概览
3. **管理产品** - 添加、编辑、删除旅游产品
4. **管理订单** - 查看所有订单，更新订单状态
5. **管理用户** - 查看用户列表，修改用户角色

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发规范

- 使用 TypeScript 进行开发
- 遵循 ESLint 代码规范
- 提交代码前请运行 `npm run build` 确保构建通过
- 提交信息使用英文描述

## 📄 许可证

MIT License

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 邮箱：support@tourism.com
- GitHub Issues

---

**旅游营销系统** - 为您提供优质的旅游产品服务 ✨
