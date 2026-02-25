export const getDisposalMethod = (type, material, isDirty) => {
  if (type === 'รีไซเคิล') {
    return isDirty ? 'ล้างให้สะอาดก่อน แล้วแยกขายร้านรับซื้อ' : `แยก ${material || 'รีไซเคิล'} ไปรีไซเคิล`
  }
  if (type === 'เปียก') return 'ฝังดินทำปุ๋ยหมัก หรือทิ้งถังขยะเปียก'
  if (type === 'ทั่วไป') return 'ทิ้งถังขยะทั่วไป รอเก็บ'
  if (type === 'อันตราย') return 'เก็บแยกต่างหาก ส่งจุดรวบรวมขยะอันตรายของเทศบาล'
  return 'ทิ้งถังขยะทั่วไป'
}
