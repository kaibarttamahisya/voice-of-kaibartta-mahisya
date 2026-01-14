
import React from 'react';

const Movement: React.FC = () => {
  const blogPosts = [
    {
      title: "How to Apply for OBC Certificate - Step by Step",
      category: "Guide",
      summary: "মাহিষ্য পরিবারের ছাত্রছাত্রীদের জন্য ওবিসি সার্টিফিকেট পাওয়ার পূর্ণাঙ্গ নির্দেশিকা।"
    },
    {
      title: "History of the Chasi Kaibartta Rebellion",
      category: "History",
      summary: "রাজা দিব্যর কৈবর্ত বিদ্রোহের অজানা কাহিনী এবং আমাদের বীরত্বের ইতিহাস।"
    },
    {
      title: "Why Unity is Essential in the Digital Age",
      category: "Opinion",
      summary: "ডিজিটাল যুগে মাহিষ্য সম্প্রদায়ের সংহতি এবং এর সুদূরপ্রসারী গুরুত্ব।"
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-deep-green mb-4">Digital Movement & Awareness</h1>
        <p className="text-stone-600 mb-12">সাধারণ মাহিষ্য পরিবারগুলোকে সচেতন করার জন্য আমাদের গাইড ও ব্লগ সেকশন।</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 flex flex-col">
              <div className="h-48 bg-stone-200 relative">
                <img src={`https://picsum.photos/seed/${index+42}/600/400`} alt="Post Thumb" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-gold text-deep-green text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-bold text-stone-800 mb-4">{post.title}</h3>
                <p className="text-stone-600 mb-6">{post.summary}</p>
                <button className="text-terracotta font-bold hover:underline">Read More →</button>
              </div>
            </article>
          ))}
        </div>

        {/* Movement Slogan Banner */}
        <div className="mt-20 bg-terracotta text-white p-12 rounded-3xl text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-serif mb-6 italic">"মাটির টানে, রক্তের বাঁধনে"</h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            আমরা কেবল একটি ওয়েবসাইট নই, আমরা একটি কণ্ঠস্বর। আমাদের লক্ষ্য বাংলার প্রতিটি মাহিষ্য পরিবারের কাছে পৌঁছে যাওয়া।
          </p>
        </div>
      </div>
    </div>
  );
};

export default Movement;
