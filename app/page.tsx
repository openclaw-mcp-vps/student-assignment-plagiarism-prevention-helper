export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          For College Students &amp; Writing Centers
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Catch Plagiarism <span className="text-[#58a6ff]">Before</span> Your Professor Does
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          Upload your paper and get instant plagiarism analysis, proper citation suggestions, and AI-powered rewriting tips to boost your originality score — all before you hit submit.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-3 rounded-xl transition-colors"
        >
          Start for $8/mo
        </a>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-[#8b949e]">
          <li>✓ Instant scan results</li>
          <li>✓ Citation suggestions</li>
          <li>✓ Rewrite recommendations</li>
          <li>✓ Cancel anytime</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold text-white">Simple, Student-Friendly Pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex items-end gap-2">
            <span className="text-5xl font-extrabold text-white">$8</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to submit with confidence.</p>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              'Unlimited document scans',
              'Plagiarism similarity report',
              'Smart citation suggestions (APA, MLA, Chicago)',
              'AI rewriting recommendations',
              'Supports PDF, DOCX, and plain text',
              'Priority email support',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors"
          >
            Get Started
          </a>
          <p className="text-center text-xs text-[#8b949e]">No contracts. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: 'How does the plagiarism scan work?',
              a: 'You upload your document and our system analyzes it against a large database of academic sources, websites, and publications. You receive a similarity report with highlighted passages and suggested citations within seconds.'
            },
            {
              q: 'What file formats are supported?',
              a: 'We support PDF, DOCX, and plain text (.txt) files. You can also paste your text directly into the editor if you prefer not to upload a file.'
            },
            {
              q: 'Will my paper be stored or shared?',
              a: 'No. Your documents are processed securely and never stored after analysis is complete. Your academic work stays private.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-5 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
