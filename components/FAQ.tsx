'use client';

const qas = [
  {q: 'How do I add receipts?', a: 'On launch, you’ll receive a private forwarding address (e.g. you@receiptvault.com). Forward any receipt email there. We auto‑parse subject, merchant, amount, and date.'},
  {q: 'Do you read my whole inbox?', a: 'No. Early access uses forwarding only. Later, optional read‑only Gmail/Outlook connection will bulk import older receipts if you choose.'},
  {q: 'Will this work for paper receipts?', a: 'Yes, shortly after launch we’ll add mobile scan with OCR. For now, email receipts are supported.'},
  {q: 'How do return alerts work?', a: 'We calculate common windows (e.g., 30 days) per merchant, and remind you 15/7/3 days before the deadline with links to return/price‑adjust pages.'}
];

export default function FAQ(){
  return (
    <section className="section py-24">
      <h2 className="h1 text-center">FAQ</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {qas.map((qa,i)=> (
          <details key={i} className="card">
            <summary className="cursor-pointer font-semibold">{qa.q}</summary>
            <p className="mt-2 opacity-80 text-sm">{qa.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
