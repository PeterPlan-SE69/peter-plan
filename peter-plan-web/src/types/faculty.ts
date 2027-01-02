// สาขา (หลักสูตร)
export interface Major {
  // ใช้ใน URL เช่น ?major=applied-cs
  id: string
  name: string
}

// ภาควิชา 1 ภาค มีได้หลายสาขา
export interface Department {
  id: string
  name: string
  majors: Major[]
}

// คณะ: บางคณะแบ่งเป็นภาควิชา (departments) บางคณะมีสาขาเลย (majors)
export interface Faculty {
  id: string
  name: string
  departments?: Department[]
  majors?: Major[]
}
