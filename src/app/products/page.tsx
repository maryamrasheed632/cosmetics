import Image from 'next/image'

type Product = { id: string; name: string; price: number; img: string; desc: string }

const PRODUCTS: Product[] = [
  { id: 'rose-serum', name: 'Rose Serum', price: 29, img: '/serum.jpeg', desc: 'Hydrating facial serum with rose extract.' },
  { id: 'glow-cream', name: 'Glow Cream', price: 34, img: '/cream.jpeg', desc: 'Lightweight moisturizer for daily glow.' },
  { id: 'velvet-lip', name: 'Velvet Lip', price: 19, img: '/velvet.jpeg', desc: 'Long-lasting velvety lipstick.' }
]

export default function Products() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Products</h1>
      <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="relative h-56 w-full">
              <Image src={p.img} alt={p.name} fill style={{objectFit:'cover'}} />
            </div>
            <div className="p-4">
              <h3 className="font-medium">{p.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">${p.price}</span>
                <button className="px-3 py-1 border rounded">Add</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}