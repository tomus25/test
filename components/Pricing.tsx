'use client';

const tiers = [
  { name: 'Starter', price: '$6/mo', note: 'billed monthly', features: ['500 receipts/mo', 'Return alerts', 'CSV export'] },
  { name: 'Pro', price: '$12/mo', note: 'billed monthly', features: ['Unlimited receipts', 'Warranties & tags', 'PDF export & search'] },
  { name: 'Team', price: '$29/mo', note: 'billed monthly', features: ['3 users', 'Shared folders', 'Admin export'] },
];

export default function Pricing(){
  return (
    <section className="section py-24">
      <h2 className="h1 text-center">Simple pricing</h2>
      <p className="lead text-center opacity-80 mt-2">30‑day free trial. Cancel anytime.</p>
      <div className="grid md:grid-cols-3 gap-4 mt-10">
        {tiers.map(t=> (
          <div key={t.name} className="card">
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold">{t.name}</h3>
              <div className="text-lg font-bold">{t.price}</div>
            </div>
            <p className="text-sm opacity-70 mt-1">{t.note}</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {t.features.map((f,i)=> <li key={i}>• {f}</li>)}
            </ul>
            <a href="#waitlist" className="btn mt-6 w-full">Get early access</a>
          </div>
        ))}
      </div>
    </section>
  );
}
