import { motion } from 'motion/react'

function App() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#f2fbf6] px-4 py-10 sm:px-6">
      <div className="flex max-w-md flex-col items-center text-center">
        <motion.img
          src="/kharcha-logo.png"
          alt="Kharcha Book logo"
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 h-[90px] w-[90px] object-contain drop-shadow-[0_10px_20px_rgba(4,120,87,0.18)] sm:h-[110px] sm:w-[110px]"
        />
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
