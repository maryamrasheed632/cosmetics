export default function Contact() {
return (
<div className="max-w-xl space-y-6">
<h1 className="text-3xl font-bold">Contact Us</h1>
<p className="text-slate-700">Questions about products or orders? Drop us a message.</p>


<form className="bg-white p-6 rounded-lg shadow space-y-4">
<label className="block">
<span className="text-sm">Name</span>
<input className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="Your name" />
</label>
<label className="block">
<span className="text-sm">Email</span>
<input type="email" className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="you@example.com" />
</label>
<label className="block">
<span className="text-sm">Message</span>
<textarea className="mt-1 block w-full rounded-md border px-3 py-2" rows={5} placeholder="How can we help?" />
</label>
<button type="submit" className="px-4 py-2 bg-slate-900 text-white rounded">Send Message</button>
</form>
</div>
)
}