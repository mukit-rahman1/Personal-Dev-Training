'use client'
import { useRouter } from 'next/navigation'

const Page = () => {
  const router = useRouter()

  const goToRandomFrontend = async () => {
    const res = await fetch('/api/randomFrontendQ') // gets random question
    const data = await res.json()
    const id = data.id

    router.push(`/frontend/${id}`)
  }

  return (
    <div>
      <button onClick={goToRandomFrontend}>Frontend</button>
      <button>Backend</button>
      <button>Data Sci</button>
    </div>
  )
}

export default Page
