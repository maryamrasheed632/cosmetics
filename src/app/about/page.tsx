export default function About() {
return (
<div className="space-y-6">
<h1 className="text-3xl font-bold">About Bloom</h1>
<p className="text-slate-700">Bloom Cosmetics was founded with one mission: to create clean, effective, and sensorial products that work. We source ethically and focus on ingredients that nourish skin without harsh chemicals.</p>
<section className="grid md:grid-cols-2 gap-6">
<div className="bg-white p-6 rounded-lg shadow">
<h3 className="font-semibold">Our Philosophy</h3>
<p className="mt-2 text-slate-600">Simplicity. Transparency. Efficacy.</p>
</div>
<div className="bg-white p-6 rounded-lg shadow">
<h3 className="font-semibold">Sustainability</h3>
<p className="mt-2 text-slate-600">Packaging designed to reduce waste and formulas free from animal testing.</p>
</div>
</section>
</div>
)
}