import { useState, useEffect } from 'react'
import { ArrowLeft, Search, Trash2, History as HistoryIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ResultCard from '../components/ResultCard'

export default function History() {
  const [history, setHistory] = useState([])
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wasteHistory') || '[]')
    setHistory(saved)
  }, [])

  const filteredHistory = history.filter(item =>
    item.type?.includes(search) || item.material?.includes(search)
  )

  const clearHistory = () => {
    if (window.confirm('ลบประวัติทั้งหมดใช่ไหม?')) {
      localStorage.removeItem('wasteHistory')
      setHistory([])
    }
  }

  const statTypes = [
    { label: 'รีไซเคิล', color: 'bg-green-50 border-green-200 text-green-700' },
    { label: 'เปียก', color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { label: 'ทั่วไป', color: 'bg-gray-50 border-gray-200 text-gray-700' },
    { label: 'อันตราย', color: 'bg-red-50 border-red-200 text-red-700' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-1 text-green-600 hover:text-green-800 font-medium text-sm sm:text-base"
        >
          <ArrowLeft size={20} />
          <span>กลับหน้าแรก</span>
        </button>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center space-x-2 bg-red-100 text-red-700 px-3 py-2 sm:px-5 sm:py-2 rounded-xl hover:bg-red-200 transition font-semibold text-sm"
          >
            <Trash2 size={16} />
            <span>ลบทั้งหมด</span>
          </button>
        )}
      </div>

      <h1 className="text-2xl sm:text-4xl font-bold text-green-800 flex items-center space-x-2 mb-6">
        <HistoryIcon size={28} className="shrink-0" />
        <span>ประวัติการคัดแยก</span>
      </h1>

      {/* Stats */}
      {history.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {statTypes.map(({ label, color }) => (
            <div key={label} className={`p-3 sm:p-4 rounded-2xl border-2 text-center ${color}`}>
              <p className="text-2xl sm:text-3xl font-bold">
                {history.filter(h => h.type === label).length}
              </p>
              <p className="text-xs sm:text-sm font-semibold mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="ค้นหาประเภทขยะหรือวัสดุ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 border-2 border-green-200 rounded-2xl focus:ring-4 focus:ring-green-100 focus:border-green-500 text-base bg-white"
        />
      </div>

      {/* จำนวนผลลัพธ์ */}
      {history.length > 0 && (
        <p className="text-sm text-gray-400 mb-4">
          พบ {filteredHistory.length} รายการ
          {search && ` สำหรับ "${search}"`}
        </p>
      )}

      {/* Empty state */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-16 sm:py-24">
          <Trash2 size={56} className="mx-auto mb-6 text-gray-300" />
          <h3 className="text-xl sm:text-2xl font-bold text-gray-500 mb-3">
            {search ? 'ไม่พบผลการค้นหา' : 'ยังไม่มีประวัติ'}
          </h3>
          <p className="text-gray-400 text-sm sm:text-base mb-8">
            {search ? 'ลองค้นหาคำอื่น' : 'ลองอัปโหลดภาพขยะเพื่อเริ่มคัดแยก'}
          </p>
          {!search && (
            <button
              onClick={() => navigate('/classify')}
              className="bg-green-600 text-white py-3 px-8 rounded-2xl font-bold text-base hover:bg-green-700 transition"
            >
              เริ่มคัดแยกขยะ
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHistory.map(item => (
            <ResultCard key={item.id} item={item} />
          ))}
        </div>
      )}

      <p className="text-center mt-10 text-xs text-gray-400">
        เก็บบันทึกสูงสุด 50 รายการล่าสุดใน localStorage
      </p>
    </div>
  )
}
