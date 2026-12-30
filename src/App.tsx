import { Wallet } from 'lucide-react'

function App() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#f2fbf6] px-4 py-10 sm:px-6">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-sm sm:h-20 sm:w-20">
          <Wallet className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-emerald-700 sm:text-5xl">
          Kharcha Book
        </h1>
        <p className="mt-3 text-base font-medium text-emerald-900/80 sm:text-xl">
          Every Rupee Counts.
        </p>
        <p className="mt-4 text-xs text-slate-500 sm:text-sm">
          Official website under development.
        </p>
      </div>
    </main>
  )
}

export default App
