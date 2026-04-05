"use client";

import Header from "../../components/layout/Header";
import { Download, Filter, RefreshCw, Search, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function QueryPage() {
  const [results] = useState([
    { id: "#1001", name: "销售数据_2026_Q1", type: "CSV", status: "normal", updateTime: "2026-04-04 10:30" },
    { id: "#1002", name: "用户行为分析", type: "JSON", status: "normal", updateTime: "2026-04-04 09:15" },
    { id: "#1003", name: "财务报表_3月", type: "Excel", status: "warning", updateTime: "2026-04-03 18:20" },
    { id: "#1004", name: "产品库存清单", type: "CSV", status: "normal", updateTime: "2026-04-03 16:45" },
    { id: "#1005", name: "客户反馈汇总", type: "PDF", status: "normal", updateTime: "2026-04-03 14:30" },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
          {/* 左侧边栏 - 查询方式 - 对应 UI 右上左侧 */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <h3 className="font-semibold text-gray-800 mb-4 text-sm flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                其他查询方式（表单形式）
              </h3>

              <div className="space-y-4">
                {[
                  { label: "时间范围", placeholder: "选择日期范围" },
                  { label: "数据类型", placeholder: "全部类型" },
                  { label: "文件大小", placeholder: "不限" },
                  { label: "上传用户", placeholder: "全部用户" },
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-600">{item.label}</label>
                    <div className="relative">
                      <select className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 appearance-none cursor-pointer hover:border-blue-300 transition-colors outline-none">
                        <option>{item.placeholder}</option>
                        <option>选项1</option>
                        <option>选项2</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-5">
                <button className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-xs font-medium flex items-center justify-center gap-1.5">
                  <Search className="w-3.5 h-3.5" />
                  查询
                </button>
                <button className="px-3 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium flex items-center justify-center gap-1.5">
                  <Download className="w-3.5 h-3.5" />
                  导出
                </button>
              </div>
            </div>

            {/* 快捷筛选 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <h4 className="text-xs font-semibold text-gray-600 mb-3">快捷筛选</h4>
              <div className="flex flex-wrap gap-2">
                {["今日上传", "本周热门", "我的收藏", "已分享"].map((tag) => (
                  <button key={tag} className="px-3 py-1.5 bg-gray-100 hover:bg-blue-50 text-xs text-gray-600 hover:text-blue-600 rounded-lg transition-colors font-medium">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* 中间主要内容 - 信息展示 - 对应 UI 右上中间 */}
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Filter className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-800">信息展示界面</h2>
                  <p className="text-xs text-gray-500">共找到 {results.length} 条记录</p>
                </div>
              </div>
              <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5" />
                刷新
              </button>
            </div>

            {/* 数据表格 */}
            <div className="flex-1 overflow-auto p-5">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 sticky top-0">
                  <tr>
                    <th className="text-left p-3 rounded-l-lg font-medium text-xs uppercase tracking-wider">ID</th>
                    <th className="text-left p-3 font-medium text-xs uppercase tracking-wider">文件名称</th>
                    <th className="text-left p-3 font-medium text-xs uppercase tracking-wider">类型</th>
                    <th className="text-left p-3 font-medium text-xs uppercase tracking-wider">状态</th>
                    <th className="text-left p-3 rounded-r-lg font-medium text-xs uppercase tracking-wider">更新时间</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {results.map((item) => (
                    <tr key={item.id} className="hover:bg-blue-50/50 transition-colors cursor-pointer">
                      <td className="p-3 text-gray-900 font-mono text-xs font-medium">{item.id}</td>
                      <td className="p-3">
                        <div className="font-medium text-gray-800">{item.name}</div>
                      </td>
                      <td className="p-3">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium border border-gray-200">
                          {item.type}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          item.status === 'normal' 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                        }`}>
                          {item.status === 'normal' ? '正常' : '警告'}
                        </span>
                      </td>
                      <td className="p-3 text-gray-500 text-xs">{item.updateTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 分页 */}
            <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-white">
              <span className="text-xs text-gray-500">显示 1-5 条，共 128 条</span>
              <div className="flex gap-1">
                <button className="px-3 py-1.5 text-xs border border-gray-200 rounded hover:bg-gray-50 text-gray-600">上一页</button>
                <button className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded font-medium">1</button>
                <button className="px-3 py-1.5 text-xs border border-gray-200 rounded hover:bg-gray-50 text-gray-600">2</button>
                <button className="px-3 py-1.5 text-xs border border-gray-200 rounded hover:bg-gray-50 text-gray-600">3</button>
                <button className="px-3 py-1.5 text-xs border border-gray-200 rounded hover:bg-gray-50 text-gray-600">下一页</button>
              </div>
            </div>
          </div>

          {/* 右侧边栏 - 信息卡片 - 对应 UI 右上右侧 */}
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-4">
            {[
              { title: "存储空间", value: "75%", color: "blue", desc: "已用 750GB / 1TB", width: "75%" },
              { title: "处理队列", value: "12", color: "purple", desc: "待处理任务数", width: "40%" },
              { title: "今日下载", value: "1.2K", color: "green", desc: "较昨日 +15%", width: "60%" },
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800 text-sm">{card.title}</h4>
                  <span className={`text-xs bg-${card.color}-50 text-${card.color}-600 px-2 py-1 rounded font-medium`}>
                    实时
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-end justify-between">
                    <span className={`text-3xl font-bold text-${card.color}-600`}>{card.value}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${card.color}-500 rounded-full transition-all duration-500`}
                      style={{ width: card.width }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{card.desc}</p>
                </div>
              </div>
            ))}

            <button className="w-full py-3 text-sm text-blue-600 hover:bg-blue-50 rounded-xl transition-colors border border-blue-200 flex items-center justify-center gap-2 font-medium">
              <RefreshCw className="w-4 h-4" />
              实时刷新
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}