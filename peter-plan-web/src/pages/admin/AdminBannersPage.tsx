import { useState } from 'react'
import BannerForm from '../../features/admin/banners/BannerForm.tsx'
import BannerTable from '../../features/admin/banners/BannerTable.tsx'
import { SAMPLE_BANNERS } from '../../features/admin/banners/sampleBanners.ts'
import PageTitle from '../../features/admin/components/PageTitle.tsx'

// /admin/banners : ภาพประกาศบนหน้าแรก
export default function AdminBannersPage() {
  const [banners, setBanners] = useState(SAMPLE_BANNERS)

  return (
    <>
      <PageTitle>ประกาศหน้าแรก</PageTitle>
      <BannerForm onPublish={(banner) => setBanners((current) => [...current, banner])} />
      <BannerTable banners={banners} onChange={setBanners} />
    </>
  )
}
