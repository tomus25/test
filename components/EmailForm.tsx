'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function EmailForm(){
  const [submitted, setSubmitted] = useState(false);

  return (
    <div id="waitlist" className="section py-20">
      <div className="card max-w-2xl mx-auto">
        <h2 className="h1">Get early access</h2>
        <p className="lead mt-2">Be first to try ReceiptVault. We’ll notify you as we roll out invites. No spam, ever.</p>
        {!submitted ? (
          <form action="https://formspree.io/f/xanljgqe" method="POST" className="mt-6 grid gap-4" onSubmit={()=>setSubmitted(true)}>
            <label className="label" htmlFor="email">Email</label>
            <input className="input" id="email" type="email" name="email" placeholder="you@example.com" required />

            <input type="hidden" name="source" value="landing-v1"/>
            <input type="hidden" name="interest" value="receiptvault-early"/>

            <div className="flex gap-3 items-center mt-2">
              <button className="btn" type="submit">Join waitlist</button>
              <label className="text-sm opacity-80 flex items-center gap-2">
                <input type="checkbox" name="beta" className="scale-110" defaultChecked /> I want beta access
              </label>
            </div>
          </form>
        ) : (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-6">
            <p className="text-green-300">Thanks! Check your inbox—if you don’t see an email in a few minutes, peek in Promotions/Spam.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
