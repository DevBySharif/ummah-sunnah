import SEOMeta from '../components/common/SEOMeta';

export default function Contact() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title="Contact Ummah Sunnah"
        description="Contact Ummah Sunnah for product support, wholesale inquiries, or general questions."
      />
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Contact</h1>
        <p className="mt-4 text-zinc-600">Reach us for wholesale, product support, or partnerships.</p>
      </div>
    </main>
  );
}
