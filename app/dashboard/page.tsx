import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollMarquee } from "@/components/ui/ScrollMarquee";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Core_Index 区域 - 参考UI左上部分 */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* 左侧大卡片 */}
          <div className="col-span-12 lg:col-span-6 card min-h-[300px] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">核心数据概览</h3>
              <p className="text-gray-500 mt-2">Core Index Dashboard</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/60 rounded-lg p-3">
                  <p className="text-2xl font-bold text-blue-600">2,456</p>
                  <p className="text-gray-600">总数据量</p>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <p className="text-2xl font-bold text-green-600">98.5%</p>
                  <p className="text-gray-600">准确率</p>
                </div>
              </div>
            </div>
          </div>

          {/* 右上两个小卡片 */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="card h-[140px] flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">1,234</p>
                <p className="text-sm text-gray-600 mt-1">今日上传</p>
                <p className="text-xs text-green-500 mt-1">↑ 12% 较昨日</p>
              </div>
            </div>
            <div className="card h-[140px] flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">98%</p>
                <p className="text-sm text-gray-600 mt-1">处理成功率</p>
                <p className="text-xs text-purple-500 mt-1">系统运行正常</p>
              </div>
            </div>
          </div>

          {/* 右侧竖向卡片 */}
          <div className="col-span-12 lg:col-span-3 card min-h-[300px] flex flex-col items-center justify-center bg-gradient-to-b from-orange-50 to-yellow-50 p-6">
            <div className="text-center w-full">
              <p className="text-sm text-gray-500 mb-4">系统状态监控</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="text-sm text-gray-600">API服务</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600">正常</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="text-sm text-gray-600">数据库</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600">正常</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="text-sm text-gray-600">AI引擎</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600">运行中</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 滚动播放区域 - 对应UI底部 */}
      <ScrollMarquee />
      <Footer />
    </div>
  );
}