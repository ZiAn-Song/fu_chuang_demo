import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// 内联滚动组件，避免导入问题
function ScrollMarquee() {
  const items = [
    "📈 数据实时同步完成",
    "🤖 AI模型训练进度 85%",
    "📁 新增数据类型：图像识别",
    "✅ 系统安全检测通过",
    "🔄 自动备份已启用",
    "📊 今日数据处理量：12,458 条",
  ];

  return (
    <div className="bg-gray-900 text-white py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-[scroll_25s_linear_infinite]">
        {[...items, ...items, ...items].map((item, idx) => (
          <span key={idx} className="mx-8 text-sm font-medium opacity-90 inline-flex items-center">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Core_Index 区域 - 对应 UI 左上部分 */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* 左侧大卡片 */}
          <div className="col-span-12 lg:col-span-6 min-h-[320px] rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 flex flex-col justify-center items-center text-center shadow-sm">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <span className="text-4xl">📊</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">核心数据概览</h3>
            <p className="text-gray-500 mb-6">Core Index Dashboard</p>
            <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
              <div className="bg-white/70 rounded-lg p-3 shadow-sm">
                <p className="text-2xl font-bold text-blue-600">2,456</p>
                <p className="text-xs text-gray-600">总数据量</p>
              </div>
              <div className="bg-white/70 rounded-lg p-3 shadow-sm">
                <p className="text-2xl font-bold text-green-600">98.5%</p>
                <p className="text-xs text-gray-600">准确率</p>
              </div>
            </div>
          </div>

          {/* 右上两个小卡片 */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
            <div className="flex-1 rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6 flex flex-col justify-center items-center text-center shadow-sm">
              <p className="text-4xl font-bold text-green-600">1,234</p>
              <p className="text-sm text-gray-600 mt-2">今日上传</p>
              <p className="text-xs text-green-600 mt-1">↑ 12% 较昨日</p>
            </div>
            <div className="flex-1 rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 flex flex-col justify-center items-center text-center shadow-sm">
              <p className="text-4xl font-bold text-purple-600">98%</p>
              <p className="text-sm text-gray-600 mt-2">处理成功率</p>
              <p className="text-xs text-purple-600 mt-1">系统运行正常</p>
            </div>
          </div>

          {/* 右侧竖向卡片 */}
          <div className="col-span-12 lg:col-span-3 min-h-[320px] rounded-xl border border-orange-200 bg-gradient-to-b from-orange-50 to-yellow-50 p-6 flex flex-col justify-center shadow-sm">
            <h4 className="text-center text-sm font-semibold text-gray-700 mb-6">系统状态监控</h4>
            <div className="space-y-4">
              {["API服务", "数据库", "AI引擎", "存储服务"].map((service) => (
                <div key={service} className="flex items-center justify-between p-3 bg-white/70 rounded-lg shadow-sm">
                  <span className="text-sm text-gray-700">{service}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 font-medium">正常</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* 滚动播放区域 - Main_Footer 上方 */}
      <ScrollMarquee />
      <Footer />
    </div>
  );
}