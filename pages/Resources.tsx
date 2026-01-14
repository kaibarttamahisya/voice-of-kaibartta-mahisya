
import React from 'react';

const Resources: React.FC = () => {
  const downloads = [
    { title: "West Bengal Govt. OBC Gazette Notification", type: "PDF", size: "1.2 MB" },
    { title: "Mahishya Identity in 1901 Census Records", type: "PDF", size: "2.5 MB" },
    { title: "Historical Evidences of Kaibartta-Mahishya Unity", type: "Doc", size: "850 KB" },
    { title: "Central OBC Application Guide for Students", type: "PDF", size: "1.5 MB" },
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-deep-green mb-4">Resources & Downloads</h1>
        <p className="text-stone-600 mb-12">গুরুত্বপূর্ণ সরকারি গেজেট এবং ঐতিহাসিক দলিল সংগ্রহ করুন।</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {downloads.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-stone-100 text-stone-500 text-xs font-bold px-2 py-1 rounded uppercase">{item.type}</span>
                <span className="text-stone-400 text-xs">{item.size}</span>
              </div>
              <h3 className="text-lg font-bold text-stone-800 mb-4">{item.title}</h3>
              <button className="w-full flex items-center justify-center space-x-2 bg-deep-green hover:bg-terracotta text-white py-3 rounded-xl transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                <span>Download Now</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-stone-800 text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">ঐতিহাসিক পিডিফ (PDF) ফাইল শেয়ার করতে চান?</h2>
            <p className="text-stone-400">আপনার কাছে যদি কোনো গুরুত্বপূর্ণ নথি থাকে, আমাদের ইমেইল করুন।</p>
          </div>
          <button className="mt-6 md:mt-0 bg-gold text-stone-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors">
            যোগাযোগ করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resources;
