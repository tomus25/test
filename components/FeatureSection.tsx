'use client';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

const features = [
  { title: 'Auto-organize', text: 'Forward receipts to your @receiptvault.com address — we categorize by merchant, total, and date.' },
  { title: 'Return window alerts', text: 'We remind you before 15/7/3 days so you never miss a free return.' },
  { title: 'Warranty wallet', text: 'Keep proof-of-purchase and warranty durations tied to each item.' },
  { title: 'Tax-ready export', text: 'One-click CSV/PDF of qualified expenses for your accountant or TurboTax.' },
  { title: 'Price protection (coming soon)', text: 'Get notified if price drops within the return window to request adjustment.' },
  { title: 'Private & secure', text: 'End-to-end TLS, permission-based parsing, and one-tap delete.' }
];

export default function FeatureSection(){
  return (
    <section id="how" className="section py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="h1">Your receipts, finally under control</h2>
          <p className="lead mt-3">Designed for online shoppers, parents, and freelancers. Stop digging through inboxes and photo albums.</p>
        </div>
        <motion.ul className="grid sm:grid-cols-2 gap-4" initial="hidden" whileInView="visible" viewport={{once:true}} variants={{hidden:{}, visible:{transition:{staggerChildren:.08}}}}>
          {features.map((f,i)=> (
            <motion.li key={i} className={cn('card')} initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}}>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="opacity-80 mt-1 text-sm">{f.text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
