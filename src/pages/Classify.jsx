import { useState, useRef, useEffect } from 'react'
import { ArrowLeft, CheckCircle, AlertCircle, Loader2, Droplets, Trash2, Target, ImagePlus, WifiOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/x53CZlmhu/'

export default function Classify() {
  const [image, setImage] = useState(null)
  const [isDirty, setIsDirty] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [material, setMaterial] = useState('')
  const [modelReady, setModelReady] = useState(false)
  const [modelError, setModelError] = useState(null)
  const [classifyError, setClassifyError] = useState(null)
  const fileInputRef = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    const loadModel = async () => {
      try {
        let attempts = 0
        while (!window.tmImage && attempts < 20) {
          await new Promise(r => setTimeout(r, 500))
          attempts++
        }
        if (!window.tmImage) {
          setModelError('โหลด Teachable Machine ไม่ได้ กรุณาเช็คอินเทอร์เน็ตแล้วรีเฟรช')
          return
        }
        const model = await window.tmImage.load(
          MODEL_URL + 'model.json',
          MODEL_URL + 'metadata.json'
        )
        window.classifyModel = model
        setModelReady(true)
      } catch (error) {
        console.error('Model load error:', error)
        setModelError('โหลด AI model ไม่สำเร็จ กรุณาเช็คอินเทอร์เน็ตแล้วรีเฟรช')
      }
    }
    loadModel()
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setClassifyError(null)
      // แปลงเป็น base64 เพื่อเก็บใน localStorage ได้
      const reader = new FileReader()
      reader.onloadend = () => setImage(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const getDisposalMethod = (type, mat, dirty) => {
    const methods = {
      'รีไซเคิล': dirty ? 'ล้างให้สะอาดก่อน แล้วแยกขายร้านรับซื้อ' : `แยก ${mat || 'วัสดุ'} ไปรีไซเคิล`,
      'เปียก': 'ฝังดินทำปุ๋ยหมัก หรือทิ้งถังขยะเปียก',
      'ทั่วไป': 'ทิ้งถังขยะทั่วไป รอเก็บ',
      'อันตราย': 'เก็บแยกต่างหาก ส่งจุดรวบรวมขยะอันตรายของเทศบาล'
    }
    return methods[type] || 'ทิ้งถังขยะทั่วไป'
  }

  const classifyImage = async () => {
    setLoading(true)
    setClassifyError(null)
    try {
      const model = window.classifyModel
      if (!model) {
        setClassifyError('AI model ยังไม่พร้อม กรุณารอสักครู่')
        setLoading(false)
        return
      }
      const img = document.createElement('img')
      img.crossOrigin = 'anonymous'
      img.src = image
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
      })
      const predictions = await model.predict(img)
      const topPrediction = predictions.reduce((prev, curr) =>
        curr.probability > prev.probability ? curr : prev
      )
      const categories = {
        'ขยะรีไซเคิล': 'รีไซเคิล',
        'ขยะเปียก': 'เปียก',
        'ขยะทั่วไป': 'ทั่วไป',
        'ขยะอันตราย': 'อันตราย'
      }
      const wasteType = categories[topPrediction.className] || 'ทั่วไป'
      const confidence = (topPrediction.probability * 100).toFixed(1)
      setResult({ type: wasteType, confidence, material, isDirty })

      const history = JSON.parse(localStorage.getItem('wasteHistory') || '[]')
      history.unshift({
        id: Date.now(),
        image,
        type: wasteType,
        material,
        isDirty,
        confidence,
        date: new Date().toLocaleString('th-TH')
      })
      localStorage.setItem('wasteHistory', JSON.stringify(history.slice(0, 50)))
    } catch (error) {
      console.error('Classification error:', error)
      setClassifyError('วิเคราะห์ภาพไม่สำเร็จ กรุณาลองใหม่')
    }
    setLoading(false)
  }

  const getResultStyle = (type) => {
    switch (type) {
      case 'รีไซเคิล': return 'bg-green-100 text-green-600 border-8 border-green-200'
      case 'เปียก': return 'bg-blue-100 text-blue-600 border-8 border-blue-200'
      case 'ทั่วไป': return 'bg-gray-100 text-gray-600 border-8 border-gray-200'
      case 'อันตราย': return 'bg-red-100 text-red-600 border-8 border-red-200'
      default: return 'bg-gray-100 text-gray-600 border-8 border-gray-200'
    }
  }

  const getResultIcon = (type) => {
    switch (type) {
      case 'รีไซเคิล': return <CheckCircle size={48} />
      case 'เปียก': return <Droplets size={48} />
      case 'ทั่วไป': return <Trash2 size={48} />
      case 'อันตราย': return <AlertCircle size={48} />
      default: return <Trash2 size={48} />
    }
  }

  const wasteTypes = [
    { bg: 'bg-green-500', icon: <CheckCircle size={22} className="text-white" />, label: 'ขยะรีไซเคิล', desc: 'พลาสติกสะอาด แก้ว กระดาษ' },
    { bg: 'bg-blue-500', icon: <Droplets size={22} className="text-white" />, label: 'ขยะเปียก', desc: 'เศษอาหาร ใบไม้' },
    { bg: 'bg-gray-500', icon: <Trash2 size={22} className="text-white" />, label: 'ขยะทั่วไป', desc: 'ถุงพลาสติกสกปรก' },
    { bg: 'bg-red-500', icon: <AlertCircle size={22} className="text-white" />, label: 'ขยะอันตราย', desc: 'แบตเตอรี่ หลอดไฟ' },
  ]

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <button onClick={() => navigate('/')} className="flex items-center space-x-2 text-green-600 hover:text-green-800 mb-6">
          <ArrowLeft size={20} />
          <span>กลับหน้าแรก</span>
        </button>
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 text-center">
          <div className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg ${getResultStyle(result.type)}`}>
            {getResultIcon(result.type)}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">{result.type}</h2>
          <p className="text-lg sm:text-2xl text-green-600 mb-3">ความมั่นใจ {result.confidence}%</p>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-6 max-w-xs mx-auto">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${result.confidence}%` }}
            />
          </div>
          <p className="text-base sm:text-xl text-gray-700 mb-8">
            วัสดุ: <span className="font-semibold">{result.material || 'ไม่ระบุ'}</span>{' '}
            {result.isDirty && (
              <span className="ml-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">เปื้อน</span>
            )}
          </p>
          <div className="bg-green-50 p-5 sm:p-8 rounded-2xl border-2 border-green-200 text-left">
            <h3 className="text-lg sm:text-2xl font-bold text-green-800 mb-3">📋 วิธีจัดการ</h3>
            <p className="text-base text-green-700 leading-relaxed">
              {getDisposalMethod(result.type, result.material, result.isDirty)}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <button
              onClick={() => { setResult(null); setImage(null); setClassifyError(null) }}
              className="bg-gray-200 text-gray-700 py-3 px-6 rounded-2xl font-bold text-base hover:bg-gray-300 transition"
            >
              คัดแยกใหม่
            </button>
            <button
              onClick={() => navigate('/history')}
              className="bg-green-600 text-white py-3 px-6 rounded-2xl font-bold text-base hover:bg-green-700 transition"
            >
              ดูประวัติการคัดแยก
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <button onClick={() => navigate('/')} className="flex items-center space-x-2 text-green-600 hover:text-green-800 mb-6">
        <ArrowLeft size={20} />
        <span>กลับหน้าแรก</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* ฝั่งซ้าย — ฟอร์ม */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-6">คัดแยกขยะ</h2>

          {/* Model status */}
          {!modelReady && !modelError && (
            <div className="flex items-center space-x-3 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl mb-5">
              <Loader2 size={20} className="animate-spin text-yellow-600 shrink-0" />
              <span className="text-yellow-700 font-semibold text-sm">กำลังโหลด AI model...</span>
            </div>
          )}
          {modelReady && (
            <div className="flex items-center space-x-3 p-4 bg-green-50 border-2 border-green-200 rounded-xl mb-5">
              <CheckCircle size={20} className="text-green-600 shrink-0" />
              <span className="text-green-700 font-semibold text-sm">AI พร้อมใช้งานแล้ว ✅</span>
            </div>
          )}
          {modelError && (
            <div className="flex items-center space-x-3 p-4 bg-red-50 border-2 border-red-200 rounded-xl mb-5">
              <WifiOff size={20} className="text-red-600 shrink-0" />
              <span className="text-red-700 font-semibold text-sm">{modelError}</span>
            </div>
          )}

          <div className="space-y-4">
            {/* เลือกวัสดุ */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">วัสดุประเภทไหน?</label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full p-3 border-2 border-green-200 rounded-xl text-base focus:ring-4 focus:ring-green-100 focus:border-green-500"
              >
                <option value="">เลือกวัสดุ...</option>
                <option>พลาสติก</option>
                <option>แก้ว</option>
                <option>โลหะ</option>
                <option>ผ้า</option>
                <option>ไม้</option>
                <option>ยาง</option>
                <option>เซรามิก</option>
                <option>กระดาษ</option>
              </select>
            </div>

            {/* เปื้อน */}
            <label className="flex items-center space-x-3 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl cursor-pointer hover:bg-yellow-100 transition">
              <input
                type="checkbox"
                checked={isDirty}
                onChange={(e) => setIsDirty(e.target.checked)}
                className="w-5 h-5 text-yellow-500 rounded shrink-0"
              />
              <span className="text-base font-semibold text-yellow-800">ขยะชิ้นนี้เปื้อนสิ่งสกปรก?</span>
            </label>

            {/* เลือกรูป */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current.click()}
              className="w-full bg-green-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:bg-green-700 transition flex items-center justify-center space-x-3"
            >
              <ImagePlus size={24} />
              <span>เลือกภาพ / ถ่ายรูป</span>
            </button>

            {/* preview */}
            {image && (
              <div className="border-4 border-green-200 rounded-2xl p-3 bg-green-50">
                <img src={image} alt="ขยะ" className="max-w-full h-52 object-contain mx-auto rounded-xl shadow-md" />
              </div>
            )}

            {/* classify error */}
            {classifyError && (
              <div className="flex items-center space-x-3 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                <AlertCircle size={20} className="text-red-600 shrink-0" />
                <span className="text-red-700 font-semibold text-sm">{classifyError}</span>
              </div>
            )}

            {/* ปุ่ม AI */}
            <button
              onClick={classifyImage}
              disabled={!image || loading || !modelReady}
              className="w-full bg-green-700 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  <span>กำลังวิเคราะห์...</span>
                </>
              ) : (
                <>
                  <Target size={24} />
                  <span>{modelReady ? 'คัดแยกด้วย AI' : 'รอ AI โหลด...'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ฝั่งขวา — 4 ประเภท (desktop) */}
        <div className="hidden md:block bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-bold text-green-800 mb-6 text-center">4 ประเภทขยะ</h3>
          <div className="space-y-3">
            {wasteTypes.map((item) => (
              <div key={item.label} className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-base">{item.label}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 ประเภท (mobile) — horizontal scroll */}
      <div className="mt-6 md:hidden">
        <h3 className="text-base font-bold text-green-800 mb-3">4 ประเภทขยะ</h3>
        <div className="flex space-x-3 overflow-x-auto pb-2 -mx-1 px-1">
          {wasteTypes.map((item) => (
            <div key={item.label} className="flex-shrink-0 bg-white rounded-2xl shadow p-3 w-32 text-center">
              <div className={`w-9 h-9 ${item.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                {item.icon}
              </div>
              <p className="font-bold text-xs">{item.label}</p>
              <p className="text-xs text-gray-400 mt-1 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
