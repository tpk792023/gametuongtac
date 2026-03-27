import React, { useRef } from 'react'
import { Upload } from 'lucide-react'

interface MainEditorProps {
  selectedVideo: any
  onVideoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function MainEditor({ selectedVideo, onVideoUpload }: MainEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex-1 flex flex-col relative bg-black/40 backdrop-blur-sm overflow-hidden">
      {selectedVideo ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-2xl w-full space-y-6">
            <div className="aspect-video bg-slate-900 rounded-lg border border-slate-700 flex items-center justify-center overflow-hidden shadow-2xl">
              <video
                src={selectedVideo.url}
                controls
                className="w-full h-full"
              />
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-white mb-2">
                {selectedVideo.name}
              </h2>
              <p className="text-sm text-slate-400">
                Nhấptải video để chỉnh sửa hoặc thêm câu hỏi tương tác
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-md w-full space-y-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <label
                onClick={() => fileInputRef.current?.click()}
                className="relative flex flex-col items-center gap-6 p-12 bg-slate-900 ring-1 ring-slate-800 rounded-xl hover:bg-slate-800/80 transition-all cursor-pointer"
              >
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center shadow-inner hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="space-y-2 text-center">
                  <h3 className="text-xl font-semibold text-white">Tải lên video</h3>
                  <p className="text-sm text-slate-400">Kéo thả hoặc nhấp để chọn</p>
                  <p className="text-xs text-slate-500 font-mono bg-slate-950/50 px-2 py-1 rounded inline-block">
                    Hỗ trợ MP4, WebM, Ogg
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={onVideoUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <div className="text-indigo-400 font-bold text-lg mb-1">1</div>
                <div className="text-xs text-slate-400">Tải video</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <div className="text-purple-400 font-bold text-lg mb-1">2</div>
                <div className="text-xs text-slate-400">Thêm câu hỏi</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/50">
                <div className="text-emerald-400 font-bold text-lg mb-1">3</div>
                <div className="text-xs text-slate-400">Xuất gói</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
