import Link from 'next/link'


export default function Navbar() {
return (
<header className="bg-white border-b">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link href="/" className="font-bold text-xl">Bloom</Link>
<nav className="flex gap-6 items-center">
<Link href="/">Home</Link>
<Link href="/about">About</Link>
<Link href="/products">Products</Link>
<Link href="/contact">Contact</Link>
</nav>
</div>
</header>
)
}