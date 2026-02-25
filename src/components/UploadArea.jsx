import { useState } from 'react'
import { Upload, ImagePlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function UploadArea() {
  const [dragActive, setDragActive] = useState(false)
  const navigate = useNavigate()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      localStorage.setItem('currentImage', file.name) // Simulate
      navigate('/classify')
    }
  }

  return (
    <div 
      className={`max-w-2xl mx-auto p-12 border-4 border-dashed rounded-3xl transition-all duration-300 cursor-pointer group hover:scale-105 ${
        dragActive 
          ? 'border-green-500 bg-green-50 shadow-2xl' 
          : 'border-green-300 hover:border-green-400 bg-white/50'
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      onClick={() => navigate('/classify')}
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition">
          <Upload size={32} className="text-green-600 group-hover:rotate-12 transition-transform duration-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">ลากภาพขยะมาวางที่นี่</h2>
        <p className="text-gray-600 mb-6">หรือคลิกเพื่อเลือกไฟล์ AI จะช่วยคัดแยกให้อัตโนมัติ</p>
        <div className="flex items-center space-x-2 text-sm text-green-600 font-medium">
          <ImagePlus size={16} />
          <span>รองรับ JPG, PNG สูงสุด 10MB</span>
        </div>
      </div>
    </div>
  )
}
