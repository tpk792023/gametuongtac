import React from 'react'
import { Film, Download } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 lg:px-6 bg-slate-900/50 backdrop-blur-md z-20">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 lg:w-9 lg:h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Film className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="text-sm lg:text-base font-bold text-white line-clamp-1">
            GameTuongTac
          </h1>
          <p className="text-[8px] lg:text-[10px] text-slate-400 uppercase tracking-wider font-medium hidden sm:block">
            Trình Tạo Video Tương Tác
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 lg:gap-4">
        <div className="flex items-center bg-slate-800/50 rounded-lg p-1 border border-slate-700/50">
          <button className="px-2 lg:px-3 py-1.5 rounded-md text-[10px] lg:text-xs font-medium bg-slate-700 text-white">
            Chỉnh sửa
          </button>
          <button className="px-2 lg:px-3 py-1.5 rounded-md text-[10px] lg:text-xs font-medium text-slate-400 hover:text-slate-200">
            Xem trước
          </button>
        </div>
        <button disabled className="flex items-center gap-2 bg-white text-slate-900 px-3 lg:px-4 py-1.5 lg:py-2 rounded-lg text-xs lg:text-sm font-semibold opacity-50 cursor-not-allowed">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Xuất file</span>
        </button>
      </div>
    </header>
  )
}
