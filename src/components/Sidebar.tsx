import React from 'react'
import { Mail, Play, Sparkles } from 'lucide-react'

interface SidebarProps {
  adminName: string
  adminTitle: string
  adminEmail: string
}

export default function Sidebar({ adminName, adminTitle, adminEmail }: SidebarProps) {
  return (
    <div className="hidden lg:flex w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-sm flex-col overflow-y-auto custom-scrollbar">
      <div className="p-6 space-y-6">
        {/* Admin Profile */}
        <div className="text-center space-y-3">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl shadow-indigo-500/20 ring-4 ring-slate-800">
            <span className="text-4xl">👨‍💻</span>
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">{adminName}</h3>
            <p className="text-xs text-indigo-400 font-medium">{adminTitle}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-indigo-600/10 border border-slate-700/50 transition-all group w-full">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-500">
              <Play className="w-4 h-4" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-xs font-medium text-slate-300">Hướng dẫn HD</div>
              <div className="text-[10px] text-slate-500">Xem video hướng dẫn</div>
            </div>
          </button>

          <a 
            href={`mailto:${adminEmail}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-blue-600/10 border border-slate-700/50 transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500">
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-xs font-medium text-slate-300">Email</div>
              <div className="text-[10px] text-slate-500 truncate">{adminEmail}</div>
            </div>
          </a>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30">
          <div className="flex items-center gap-2 mb-2 text-indigo-400">
            <Sparkles className="w-4 h-4" />
            <h4 className="text-xs font-bold uppercase">Thông Tin</h4>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed mb-4">
            Công cụ tạo video tương tác để nâng cao chất lượng bài giảng và tương tác học tập.
          </p>
          <a 
            href={`mailto:${adminEmail}`}
            className="flex items-center justify-center gap-2 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all"
          >
            LIÊN HỆ
          </a>
        </div>

        {/* Tagline */}
        <div className="pt-4 border-t border-slate-800/50">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center">
            <p className="text-[10px] text-indigo-300">"Tạo nội dung tương tác - Nâng cao học tập"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
