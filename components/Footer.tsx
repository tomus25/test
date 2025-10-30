export default function Footer(){
  return (
    <footer className="section py-12 border-t border-white/10">
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="logo" className="w-6 h-6"/>
          <span className="font-semibold">ReceiptVault</span>
        </div>
        <nav className="flex gap-5 text-sm">
          <a href="#how">How it works</a>
          <a href="#waitlist">Waitlist</a>
          <a href="#pricing">Pricing</a>
          <a href="#privacy">Privacy</a>
        </nav>
      </div>
      <p className="text-xs opacity-60 mt-4">© {new Date().getFullYear()} ReceiptVault. All rights reserved.</p>
    </footer>
  );
}
