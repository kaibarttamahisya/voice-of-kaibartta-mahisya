
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1632&auto=format&fit=crop"
            alt="Agricultural Heritage"
            className="w-full h-full object-cover filter brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-green via-deep-green/60 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-white/10 backdrop-blur-md rounded-full p-4 border-2 border-gold/50 shadow-2xl animate-pulse-slow">
              <img
                src="/images/logo.png"
                alt="Kaibartta Mahisya Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-gold text-lg md:text-xl font-semibold mb-2 tracking-[0.2em] uppercase">Our History, Our Rights, Our Future</h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                ভয়েস অফ <br />
                <span className="text-gold">কৈবর্ত মাহিষ্য</span>
              </h1>
              <p className="text-lg md:text-xl max-w-2xl mb-10 text-stone-300 leading-relaxed font-light">
                বাংলার মাটি ও মানুষের সাথে আমাদের শিকড়ের যোগ। ঐতিহ্যবাহী কৃষিজীবী কৈবর্ত-মাহিষ্য সম্প্রদায়ের মর্যাদা পুনরুদ্ধারে আমাদের এই ডিজিটাল কণ্ঠস্বর।
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <Link to="/history" className="bg-accent hover:bg-primary text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg transform hover:scale-105">
                  ইতিহাস জানুন
                </Link>
                <Link to="/join" className="border-2 border-primary text-primary hover:bg-primary hover:text-dark px-8 py-3 rounded-full font-bold transition-all shadow-lg transform hover:scale-105">
                  যুক্ত হোন
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section with Branding */}
      <section className="py-24 bg-light relative texture-paper">
        <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
          <img
            src="/images/logo.png"
            alt="Watermark"
            className="w-[600px] h-[600px] object-contain rotate-12"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-24 h-24 bg-gold/20 rounded-full blur-2xl"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-deep-green mb-8 border-l-8 border-gold pl-6">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
              <div className="space-y-6 text-stone-700 text-lg leading-relaxed">
                <p>
                  মাহিষ্যরা বাংলার এক অন্যতম বৃহৎ এবং ঐতিহ্যবাহী কৃষক ও যোদ্ধা সম্প্রদায়। রাজা দিব্যর কৈবর্ত বিদ্রোহ থেকে শুরু করে আধুনিক বাংলার অর্থনীতি গঠনে আমাদের ভূমিকা অপরিসীম।
                </p>
                <p>
                  <span className="text-accent font-bold">"Voice of Kaibartta Mahisya"</span> কেবল একটি ওয়েবসাইট নয়, এটি একটি প্ল্যাটফর্ম যা সম্প্রদায়ের সদস্যদের একত্রিত করতে এবং তাদের সাংবিধানিক অধিকার সম্পর্কে সচেতন করতে প্রতিশ্রুতিবদ্ধ।
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 relative">
              <div className="bg-light p-8 rounded-2xl shadow-sm border-t-4 border-accent transform transition-transform hover:-translate-y-2">
                <div className="text-accent text-3xl font-bold mb-3">ঐতিহ্য</div>
                <p className="text-sm text-stone-600 font-medium">হাজার বছরের গৌরবময় ইতিহাস ও সংস্কৃতি সংরক্ষণ।</p>
              </div>
              <div className="bg-light p-8 rounded-2xl shadow-sm border-t-4 border-dark transform transition-transform hover:-translate-y-2">
                <div className="text-dark text-3xl font-bold mb-3">অধিকার</div>
                <p className="text-sm text-stone-600 font-medium">সামাজিক ও সাংবিধানিক ন্যায়ের জন্য সংগ্রাম।</p>
              </div>
              <div className="bg-light p-8 rounded-2xl shadow-sm border-t-4 border-primary transform transition-transform hover:-translate-y-2">
                <div className="text-primary text-3xl font-bold mb-3">ঐক্য</div>
                <p className="text-sm text-stone-600 font-medium">ডিজিটাল প্ল্যাটফর্মে লক্ষ লক্ষ মানুষের সংযোগ।</p>
              </div>
              <div className="bg-light p-8 rounded-2xl shadow-sm border-t-4 border-dark transform transition-transform hover:-translate-y-2">
                <div className="text-dark text-3xl font-bold mb-3">ভবিষ্যৎ</div>
                <p className="text-sm text-stone-600 font-medium">নতুন প্রজন্মের মাহিষ্যদের জন্য সুযোগ তৈরি।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Quote Section */}
      <section className="py-24 bg-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-12 inline-block p-4 bg-white/10 rounded-full border border-gold/30">
            <img
              src="/images/icon.png"
              alt="Voice Icon"
              className="h-20 w-20 object-contain invert"
            />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 italic text-gold">"আমাদের কণ্ঠস্বর, আমাদের শক্তি"</h2>
          <p className="text-xl max-w-3xl mx-auto text-stone-300 font-light leading-relaxed">
            বাংলার মাটি ও মানুষের সাথে আমাদের যে চিরন্তন সম্পর্ক, তাকেই আমরা ডিজিটাল মাধ্যমে সারা বিশ্বের সামনে তুলে ধরতে চাই। ১৯০১ সালের সেই গৌরবময় পরিচয় আজ আমাদের পাথেয়।
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
