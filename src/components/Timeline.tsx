import React from 'react'
import { AlertCircle } from 'lucide-react'

interface TimelineProps {
  interactions: any[]
  onAddInteraction: (timestamp: number, type: string, content: string) => void
}

export default function Timeline({ interactions, onAddInteraction }: TimelineProps) {
  return (
    <div className="w-full lg:w-80 h-1/3 lg:h-auto border-t lg:border-t-0 lg:border-l border-slate-800 bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="p-4 lg:p-5 border-b border-slate-800 bg-slate-900 sticky top-0 z-10 flex items-center justify-between">
        <h2 className="font-semibold text-xs uppercase tracking-wider text-slate-500">
          Sự kiện dòng thời gian
        </h2>
        <span className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded-md">
          {interactions.length}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {interactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-6 opacity-50">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <AlertCircle className="w-5 h-5 text-slate-500" />
            </div>
            <p className="text-sm text-slate-400 font-medium mb-1">
              Chưa có tương tác nào
            </p>
            <p className="text-xs text-slate-600">
              Phát video và nhấp vào "Thêm câu hỏi" để tạo điểm tương tác.
            </p>
          </div>
        ) : (
          interactions.map((interaction) => (
            <div
              key={interaction.id}
              className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-indigo-400 mb-1">
                {Math.floor(interaction.timestamp / 60)}:{(interaction.timestamp % 60)
                  .toString()
                  .padStart(2, '0')}
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">
                {interaction.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
