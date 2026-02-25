import { CheckCircle, Droplets, Trash2, AlertCircle } from 'lucide-react'

const getDisposalMethod = (type, material, isDirty) => {
  const methods = {
    'รีไซเคิล': isDirty ? 'ล้างให้สะอาดก่อน แล้วแยกขายร้านรับซื้อ' : `แยก ${material || 'วัสดุ'} ไปรีไซเคิล`,
    'เปียก': 'ฝังดินทำปุ๋ยหมัก หรือทิ้งถังขยะเปียก',
    'ทั่วไป': 'ทิ้งถังขยะทั่วไป รอเก็บ',
    'อันตราย': 'เก็บแยกต่างหาก ส่งจุดรวบรวมขยะอันตรายของเทศบาล'
  }
  return methods[type] || 'ทิ้งถังขยะทั่วไป'
}

const getIcon = (type) => {
  switch (type) {
    case 'รีไซเคิล': return <CheckCircle size={32} className="text-green-500" />
    case 'เปียก': return <Droplets size={32} className="text-blue-500" />
    case 'ทั่วไป': return <Trash2 size={32} className="text-gray-500" />
    case 'อันตราย': return <AlertCircle size={32} className="text-red-500" />
    default: return <Trash2 size={32} className="text-gray-500" />
  }
}

const getBorderColor = (type) => {
  switch (type) {
    case 'รีไซเคิล': return 'border-green-200'
    case 'เปียก': return 'border-blue-200'
    case 'ทั่วไป': return 'border-gray-200'
    case 'อันตราย': return 'border-red-200'
    default: return 'border-gray-200'
  }
}

export default function ResultCard({ item }) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-4 ${getBorderColor(item.type)}`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shadow-sm">
              {getIcon(item.type)}
            </div>
            <div>
              <h3 className="font-bold text-xl">{item.type}</h3>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>ความมั่นใจ {item.confidence}%</span>
                {item.isDirty && (
                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">เปื้อน</span>
                )}
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap">{item.date}</span>
        </div>

        {item.image && (
          <img
            src={item.image}
            alt="ขยะ"
            className="w-full h-48 object-cover rounded-xl shadow-sm mb-4"
          />
        )}

        <div className="space-y-2 text-sm">
          <p className="text-gray-600">
            <span className="font-semibold text-gray-800">วัสดุ:</span> {item.material || 'ไม่ระบุ'}
          </p>
          <div className="bg-green-50 p-3 rounded-xl border border-green-100">
            <p className="font-semibold text-green-800 text-xs mb-1">📋 วิธีจัดการ</p>
            <p className="text-xs text-gray-700 leading-relaxed">
              {getDisposalMethod(item.type, item.material, item.isDirty)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
