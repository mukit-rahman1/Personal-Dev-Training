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
      <p className="text-center text-3xl font-extrabold absolute top-3/12 left-1/2 \
      -translate-x-1/2 -translate-y-1/2 w-full">Click on a button to continue</p>
      <p className='text-center text-xl font-bold w-full absolute top-4/12 left-1/2 -translate-x-1/2 -translate-y-1/2'>Practice Common Interview Questions</p>
      <div className='absolute top-5/12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center gap-6'>
        <button onClick={goToRandomFrontend} className="Button">Frontend</button>
        <button className="Button">Backend</button>
        <button className="Button">Data Sci</button>
      </div>
    </div>
  )
}

export default Page
