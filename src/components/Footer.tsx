export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">旅游营销系统</h3>
            <p className="text-gray-400 text-sm">为您提供优质的旅游产品和服务</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white">首页</a></li>
              <li><a href="/products" className="hover:text-white">产品列表</a></li>
              <li><a href="/profile" className="hover:text-white">个人中心</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">联系我们</h4>
            <ul className="space-y-2 text-gray-400">
              <li>电话: 123-321-4567</li>
              <li>邮箱: 2379897899@qq.com</li>
              <li>地址: 天津理工大学</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">关注我们</h4>
            <p className="text-gray-400 text-sm">获取最新旅游资讯和优惠活动</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          © 2024 旅游营销平台 版权所有
        </div>
      </div>
    </footer>
  )
}
