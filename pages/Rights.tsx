
import React from 'react';

const Rights: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-terracotta mb-4">সংরক্ষণ ও অধিকার</h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">আমাদের সাংবিধানিক অধিকার এবং সামাজিক স্বীকৃতির লক্ষ্যে আমাদের আন্দোলন।</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* State OBC Info */}
          <div className="bg-white p-8 rounded-3xl shadow-md border-t-8 border-deep-green">
            <h2 className="text-2xl font-bold text-deep-green mb-6 flex items-center">
              <span className="bg-deep-green text-white w-10 h-10 rounded-full flex items-center justify-center mr-3 text-sm">WB</span>
              পশ্চিমবঙ্গ রাজ্য ওবিসি (OBC)
            </h2>
            <div className="space-y-4 text-stone-700">
              <p className="font-medium bg-stone-100 p-4 rounded-lg">
                বর্তমানে পশ্চিমবঙ্গ সরকারের ওবিসি তালিকায় <span className="text-terracotta font-bold">"Hele/Halia/Chasi-Kaibartta (Mahishya)"</span> এবং <span className="text-terracotta font-bold">"Das Kaibartta"</span> অন্তর্ভুক্ত রয়েছে।
              </p>
              <p>
                কিন্তু এই সুবিধার সঠিক বণ্টন এবং প্রতিটি ব্লকে মাহিষ্য ছাত্রছাত্রীদের জন্য সঠিক সময়ে সার্টিফিকেট প্রদানের প্রক্রিয়া নিয়ে এখনও অনেক সমস্যা বিদ্যমান।
              </p>
              <ul className="list-check space-y-2">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span>রাজ্যস্তরে শিক্ষা ও চাকরিতে সংরক্ষণ সুবিধা।</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span>সামাজিক উন্নয়নের জন্য সরকারি স্কিম।</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Central OBC Demand */}
          <div className="bg-white p-8 rounded-3xl shadow-md border-t-8 border-gold">
            <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
              <span className="bg-gold text-white w-10 h-10 rounded-full flex items-center justify-center mr-3 text-sm">IN</span>
              কেন্দ্রীয় ওবিসি (Central OBC) মর্যাদা
            </h2>
            <div className="space-y-4 text-stone-700">
              <p className="font-medium text-terracotta">কেন কেন্দ্রীয় ওবিসি মর্যাদা প্রয়োজন?</p>
              <ol className="list-decimal pl-5 space-y-3">
                <li><strong>কেন্দ্রীয় শিক্ষা প্রতিষ্ঠানে সুযোগ:</strong> IIT, IIM বা কেন্দ্রীয় বিশ্ববিদ্যালয়ে ভর্তির জন্য এই মর্যাদা অপরিহার্য।</li>
                <li><strong>কেন্দ্রীয় সরকারি চাকরি:</strong> রেলওয়ে, ব্যাংক বা কেন্দ্রীয় সশস্ত্র বাহিনীতে সংরক্ষণের সুবিধার জন্য।</li>
                <li><strong>সাম্য ও মর্যাদা:</strong> অন্যান্য রাজ্যের অনুরূপ কৃষক সম্প্রদায়ের মতো কেন্দ্রীয় তালিকায় অন্তর্ভুক্ত হওয়া আমাদের ন্যায্য দাবি।</li>
              </ol>
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 mt-4">
                <p className="text-sm text-amber-800 italic">"আমাদের লড়াই রাজনৈতিক নয়, আমাদের লড়াই সামাজিক ন্যায় এবং ভবিষৎ প্রজন্মের উন্নতির জন্য।"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <section className="mt-16 bg-deep-green text-white p-12 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">আপনার অধিকার সম্পর্কে জানুন</h2>
            <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
              মাহিষ্য পরিবারের প্রতিটি সদস্যের উচিৎ তাদের সাংবিধানিক অধিকার সম্পর্কে সচেতন হওয়া। আমরা আপনার পাশে আছি।
            </p>
            <button className="bg-gold hover:bg-yellow-600 text-deep-green font-bold px-10 py-4 rounded-full transition-colors shadow-xl">
              সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Rights;
