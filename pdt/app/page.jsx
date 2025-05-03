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

  const goToRandomBackend = async () => {
    const res = await fetch('/api/backendQuestions')
    const data = await res.json()
    const id = data.id

    router.push(`/backend/${id}`)
  }

  const goToRandomDataSci = async () => {
    const res = await fetch('/api/dataSciQuestions')
    const data = await res.json()
    const id = data.id

    router.push(`/datasci/${id}`)
  }


  const goToMusic = () => {
    router.push('/music')
  }

  const goToCodeReview = () => {
    router.push('/codeReview')
  }

  return (
    <div>
      <p className="text-center text-3xl font-extrabold absolute top-3/12 left-1/2 \
      -translate-x-1/2 -translate-y-1/2 w-full">Click on a button to continue</p>
      <p className='text-center text-xl font-bold w-full absolute top-4/12 left-1/2 -translate-x-1/2 -translate-y-1/2'>Practice Common Interview Questions</p>
      <div className='absolute top-5/12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center gap-6'>
        <button onClick={goToRandomFrontend} className="Button">Frontend</button>
        <button onClick={goToRandomBackend} className="Button">Backend</button>
        <button onClick={goToRandomDataSci} className="Button">Data Sci</button>
      </div>

      <div className="absolute top-7/12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
        <p className="text-center text-3xl font-extrabold">Jam and Tune Selector Menu</p>
        <button onClick={goToMusic} className="Button absolute top-20 left-1/2 -translate-x-1/2 -translate-y-1/2">Open Music Menu</button>
      </div>

      <div className="absolute top-9/12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
        <p className="text-center text-3xl font-extrabold">LeetCode Answer Analysis and Critique</p>
        <button onClick={goToCodeReview} className="Button absolute top-20 left-1/2 -translate-x-1/2 -translate-y-1/2">Open Code Review</button>
      </div>
    </div>
  )
}

export default Page
