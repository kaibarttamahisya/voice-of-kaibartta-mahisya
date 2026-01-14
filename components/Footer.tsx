
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-deep-green text-stone-300 pt-16 pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-white rounded-full p-1 border-2 border-gold shadow-lg">
                <img
                  src="/images/icon.png"
                  alt="Footer Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-gold">Voice of Kaibartta Mahisya</h3>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              বাংলার ঐতিহ্যবাহী কৃষিজীবী কৈবর্ত-মাহিষ্য সম্প্রদায়ের ইতিহাস সংরক্ষণ, সামাজিক অধিকার সচেতনতা এবং একটি শক্তিশালী ডিজিটাল ঐক্য প্ল্যাটফর্ম। আমাদের ইতিহাসই আমাদের গর্ব।
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 border-b border-gold/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/history" className="hover:text-gold transition-colors flex items-center"><span className="mr-2">›</span>ঐতিহাসিক প্রেক্ষাপট</Link></li>
              <li><Link to="/rights" className="hover:text-gold transition-colors flex items-center"><span className="mr-2">›</span>সংরক্ষণ ও অধিকার</Link></li>
              <li><Link to="/resources" className="hover:text-gold transition-colors flex items-center"><span className="mr-2">›</span>Resources & Downloads</Link></li>
              <li><Link to="/join" className="hover:text-gold transition-colors flex items-center"><span className="mr-2">›</span>Join the Movement</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 border-b border-gold/30 pb-2 inline-block">Connect With Us</h4>
            <p className="text-sm mb-6 text-stone-400">সদস্য হতে বা আরও জানতে আমাদের সোশ্যাল মিডিয়া ফলো করুন।</p>
            <div className="flex space-x-4">
              {/* Facebook */}
              <a href="https://www.facebook.com/kaibarttamashishya" target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-white/40 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm border border-primary/10">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
              </a>
              {/* Instagram */}
              <a href="https://www.instagram.com/kaibartta_mahisya?igsh=OXVmY2oyMXg0NW52" target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-white/40 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm border border-primary/10">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
              {/* X / Twitter */}
              <a href="https://x.com/koibartamahisya?t=3IAbBfy73Ipfn5xanYrsUw&s=09" target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-white/40 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm border border-primary/10">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              {/* YouTube */}
              <a href="https://youtube.com/@chasikaibarttasamaj4575?si=OuExrRe6c_erL-fL" target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-white/40 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm border border-primary/10">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 text-center">
          <p className="text-xs text-stone-500">&copy; {new Date().getFullYear()} Voice of Kaibartta Mahisya. Proudly preserving our heritage.</p>
          <p className="mt-2 text-[10px] text-gold/60 tracking-[0.3em] uppercase">Our History, Our Rights, Our Future</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
