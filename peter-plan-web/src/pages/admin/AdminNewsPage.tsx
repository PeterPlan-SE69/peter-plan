import { useState } from 'react'
import PageTitle from '../../features/admin/components/PageTitle.tsx'
import NewsForm from '../../features/admin/news/NewsForm.tsx'
import NewsHistoryTable from '../../features/admin/news/NewsHistoryTable.tsx'
import { SAMPLE_NEWS } from '../../features/admin/news/sampleNews.ts'

// /admin/news : โพสต์ข่าวสาร และประวัติการโพสต์
export default function AdminNewsPage() {
  // API: ตอนนี้เก็บในหน้าเว็บ ออกจากหน้านี้แล้วข้อมูลกลับเป็นตัวอย่าง
  const [posts, setPosts] = useState(SAMPLE_NEWS)

  return (
    <>
      <PageTitle>ข่าวสาร</PageTitle>
      <NewsForm onPublish={(post) => setPosts((current) => [post, ...current])} />
      <NewsHistoryTable posts={posts} onDelete={(id) => setPosts((current) => current.filter((post) => post.id !== id))} />
    </>
  )
}
