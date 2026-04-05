"use client";

export function ScrollMarquee() {
  const items = [
    "📈 数据实时同步完成",
    "🤖 AI模型训练进度 85%",
    "📁 新增数据类型：图像识别",
    "✅ 系统安全检测通过",
    "🔄 自动备份已启用",
    "📊 今日数据处理量：12,458 条",
    "🎯 预测准确率提升至 96.5%",
  ];

  return (
    <div className="bg-gray-900 text-white py-4 overflow-hidden">
      <div className="relative flex overflow-x-hidden">
        <div className="animate-scroll flex whitespace-nowrap">
          {[...items, ...items].map((item, idx) => (
            <span key={idx} className="mx-8 text-sm font-medium opacity-90 flex items-center gap-2">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}