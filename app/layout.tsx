import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PlagiarismGuard – Avoid Accidental Plagiarism Before Submission',
  description: 'Scan your paper, get citation suggestions, and rewrite for originality before you submit. Built for college students and writing centers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="82a48791-c504-4975-9acd-3a0641043a65"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
