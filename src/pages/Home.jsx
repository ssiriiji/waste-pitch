import { Link } from 'react-router-dom'
import { Image, Upload, Target, History } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function HomePage() {
  const [dragActive, setDragActive] = useState(false)
  const navigate = useNavigate()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    navigate('/classify')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 sm:w-24 sm:h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Target size={32} className="text-white sm:hidden" />
          <Target size={44} className="text-white hidden sm:block" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent mb-4">
          คัดแยกขยะอัจฉริยะ
        </h1>
        <p className="text-base sm:text-xl text-gray-700 max-w-xl mx-auto mb-8 px-2">
          อัปโหลดภาพขยะ แล้ว AI จะช่วยคัดแยกและบอกวิธีจัดการที่ถูกต้อง
        </p>

        {/* Upload area */}
        <div
          className={`mx-auto p-8 sm:p-12 border-4 border-dashed rounded-3xl transition-all duration-300 cursor-pointer group hover:scale-105 ${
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
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition">
              <Upload size={28} className="text-green-600 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-2">ลากภาพขยะมาวางที่นี่</h2>
            <p className="text-gray-500 text-sm sm:text-base mb-4">หรือแตะเพื่อเลือกรูป</p>
            <span className="text-xs sm:text-sm text-green-600 font-medium">รองรับ JPG, PNG</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
            <Image size={24} className="text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-green-700 mb-2">คัดแยกทันที</h3>
          <p className="text-gray-500 text-sm mb-4">อัปโหลดภาพขยะ AI วิเคราะห์ 4 ประเภททันที</p>
          <Link to="/classify" className="block w-full bg-green-600 text-white py-3 px-4 rounded-xl font-semibold text-center hover:bg-green-700 transition text-sm">
            เริ่มคัดแยก
          </Link>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <History size={24} className="text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-blue-700 mb-2">ดูประวัติ</h3>
          <p className="text-gray-500 text-sm mb-4">ตรวจสอบขยะที่เคยคัดแยก ดูวิธีจัดการย้อนหลัง</p>
          <Link to="/history" className="block w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold text-center hover:bg-blue-700 transition text-sm">
            ดูประวัติ
          </Link>
        </div>
      </div>
    </div>
  )
}
