"use client";

import Header from "../../components/layout/Header";
import { Upload, File, Check, Clock, X } from "lucide-react";
import { useState } from "react";

export default function UploadPage() {
  const [uploads, setUploads] = useState([
    { id: 1, name: "data_2026_01.csv", status: "completed", time: "2分钟前", size: "2.4 MB" },
    { id: 2, name: "images_batch_03.zip", status: "processing", time: "5分钟前", size: "156 MB" },
    { id: 3, name: "report_q4.pdf", status: "completed", time: "10分钟前", size: "1.8 MB" },
    { id: 4, name: "users_data.json", status: "pending", time: "刚刚", size: "856 KB" },
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <Check className="w-4 h-4 text-green-600" />;
      case 'processing':
        return <Clock className="w-4 h-4 text-orange-500 animate-pulse" />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '传输完成';
      case 'processing': return '处理中...';
      default: return '等待中';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 text-green-700 border border-green-200';
      case 'processing': return 'bg-orange-50 text-orange-700 border border-orange-200';
      default: return 'bg-gray-50 text-gray-600 border border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">数据上传</h2>
          <p className="text-gray-500 mt-1">支持多种数据类型批量上传与解析</p>
        </div>

        {/* 三列数据类型 - 对应 UI 左下部分 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { type: 1, name: "结构化数据", formats: "CSV, Excel, JSON", color: "blue", bg: "from-blue-50 to-indigo-50", border: "border-blue-200" },
            { type: 2, name: "文档资料", formats: "PDF, Word, TXT", color: "green", bg: "from-green-50 to-emerald-50", border: "border-green-200" },
            { type: 3, name: "多媒体文件", formats: "图片, 音频, 视频", color: "purple", bg: "from-purple-50 to-pink-50", border: "border-purple-200" },
          ].map((item) => (
            <div key={item.type} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <span className={`text-xs bg-${item.color}-100 text-${item.color}-600 px-2 py-1 rounded-full font-medium`}>
                  类型 {item.type}
                </span>
              </div>

              <div className={`border-2 border-dashed ${item.border} rounded-xl p-8 text-center hover:bg-gradient-to-br ${item.bg} transition-all cursor-pointer group bg-gray-50/50`}>
                <div className={`w-12 h-12 bg-${item.color}-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <Upload className={`w-6 h-6 text-${item.color}-600`} />
                </div>
                <p className="text-sm font-medium text-gray-700">点击或拖拽上传</p>
                <p className="text-xs text-gray-400 mt-1">{item.formats}</p>
              </div>

              <button className="w-full mt-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2">
                <Upload className="w-4 h-4" />
                上传文件
              </button>
            </div>
          ))}
        </div>

        {/* 最近上传记录 */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div>
              <h3 className="font-semibold text-gray-800">最近上传记录</h3>
              <p className="text-xs text-gray-500 mt-1">显示最近 10 条上传记录</p>
            </div>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium">
              查看全部
            </button>
          </div>

          <div className="p-6 space-y-3">
            {uploads.map((upload) => (
              <div key={upload.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-gray-100">
                    <File className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{upload.name}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span>{upload.size}</span>
                      <span>•</span>
                      <span>{upload.time}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${getStatusStyle(upload.status)}`}>
                    {getStatusIcon(upload.status)}
                    {getStatusText(upload.status)}
                  </span>
                  <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-100 rounded-lg transition-all">
                    <X className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 底部知识库状态 - 对应 UI 左下角 */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-800">上传知识库显示传输状态（解析完成显示）</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-blue-600 font-medium">实时同步中</span>
          </div>
        </div>
      </main>
    </div>
  );
}