import Image from 'next/image'
import Link from 'next/link'


export default function Home() {
return (
<section className="space-y-8">
<div className="grid md:grid-cols-2 gap-8 items-center">
<div>
<h1 className="text-4xl md:text-5xl font-bold">Bloom Cosmetics</h1>
<p className="mt-4 text-lg text-slate-700">Natural ingredients. Luxurious feel. Clean beauty for all skin types.</p>
<div className="mt-6 flex gap-4">
<Link href="/products" className="px-6 py-3 bg-slate-900 text-white rounded-lg">Shop Products</Link>
<Link href="/about" className="px-6 py-3 border border-slate-300 rounded-lg">Our Story</Link>
</div>
</div>
<div className="relative h-80 w-full rounded-xl overflow-hidden shadow-lg">
<Image src="/mkup.jpeg" alt="Cosmetics" fill style={{objectFit:'cover'}} />
</div>
</div>


<div>
<h2 className="text-2xl font-semibold">Featured Products</h2>
<div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
{['rose-serum','glow-cream','velvet-lip'].map((p) => (
<article key={p} className="bg-white rounded-lg p-4 shadow">
<div className="h-48 relative rounded-md overflow-hidden">

<Image
  src={
	p === 'rose-serum'
	  ? '/serum.jpeg'
	  : p === 'glow-cream'
	  ? '/cream.jpeg'
	  : '/velvet.jpeg'
  }
  alt={p}
  fill
  style={{ objectFit: 'cover' }}
/>
</div>


<h3 className="mt-3 font-medium capitalize">{p.replace('-', ' ')}</h3>
<p className="text-sm text-slate-500 mt-1">Short description of {p}.</p>
<div className="mt-3 flex items-center justify-between">
<span className="font-semibold">$29</span>
<a href="/products" className="text-sm underline">View</a>
</div>
</article>
))}
</div>
</div>
</section>
)
}