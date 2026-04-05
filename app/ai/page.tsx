"use client";

import Header from "../../components/layout/Header";
import { Send, Bot, User, Wrench, Paperclip, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const MCPTOOLS = [
  { id: "data", name: "数据分析", desc: "分析结构化数据" },
  { id: "chart", name: "图表生成", desc: "自动生成可视化" },
  { id: "summary", name: "文本总结", desc: "长文摘要提取" },
  { id: "code", name: "代码辅助", desc: "编程问题解答" },
];

export default function AIPage() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "assistant",
      content: "你好！我是AI助手，可以帮助你分析数据、生成报告。请问有什么可以帮你的？"
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      role: "user" as const,
      content: input,
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant" as const,
        content: "我已收到你的请求，正在处理中...\n\n基于当前数据分析：\n• 数据完整性检查通过\n• 发现3个潜在优化点\n• 建议生成详细报告\n\n需要我执行具体操作吗？",
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col lg:flex-row gap-6 h-[calc(100vh-100px)]">
        {/* 左侧边栏 - MCP工具 - 对应 UI 右下左侧 */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 p-5">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Wrench className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">展示MCP工具</h3>
                <p className="text-xs text-gray-500">智能工具集</p>
              </div>
            </div>

            <div className="space-y-2 px-2 flex-1">
              {MCPTOOLS.map((tool) => (
                <button
                  key={tool.id}
                  className="w-full text-left p-3 rounded-xl hover:bg-purple-50 text-sm text-gray-700 hover:text-purple-600 transition-all group flex items-center gap-3"
                >
                  <div className="p-2 bg-gray-100 group-hover:bg-purple-100 rounded-lg transition-colors">
                    <Wrench className="w-4 h-4 text-gray-500 group-hover:text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">{tool.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{tool.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* 知识库状态 */}
            <div className="m-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-blue-800">知识库状态</span>
              </div>
              <p className="text-xs text-blue-600/80">传输完成（解析显示）</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-blue-600">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI模型已就绪</span>
              </div>
            </div>
          </div>
        </aside>

        {/* 右侧AI会话区 - 对应 UI 右下右侧 */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          {/* 头部 */}
          <div className="p-5 border-b border-gray-100 bg-white flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">AI会话</h2>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  在线
                </div>
              </div>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-medium">
              GPT-4
            </span>
          </div>

          {/* 消息区域 */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === "user" 
                    ? "bg-blue-600" 
                    : "bg-gradient-to-br from-purple-500 to-pink-500"
                }`}>
                  {msg.role === "user"
                    ? <User className="w-5 h-5 text-white" />
                    : <Bot className="w-5 h-5 text-white" />
                  }
                </div>
                <div className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === "user" 
                    ? "bg-blue-600 text-white rounded-tr-sm" 
                    : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm"
                }`}>
                  {msg.content.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-sm shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.1s]"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* 输入框 */}
          <div className="p-5 bg-white border-t border-gray-100 flex-shrink-0">
            <div className="flex gap-3 items-end bg-gray-100 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
              <button className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-xl transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入框（文字或其他）..."
                className="flex-1 bg-transparent border-0 py-3 px-2 text-sm resize-none focus:outline-none max-h-32 scrollbar-hide min-h-[44px]"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">
              按 Enter 发送消息，Shift + Enter 换行
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}