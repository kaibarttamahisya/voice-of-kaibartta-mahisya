
import React from 'react';

const History: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-12">
          <img 
            src="https://api.fal.ai/storage/v1/master/artifacts/6561f5da-6c99-4467-975a-5264047c6a0c/picsart_25-02-12_18-40-02-867.png" 
            alt="Emblem" 
            className="h-32 w-32 object-contain mb-6 drop-shadow-lg"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-deep-green text-center border-b-4 border-gold pb-4 inline-block">ঐতিহাসিক প্রেক্ষাপট</h1>
        </div>
        
        <div className="space-y-12">
          {/* Sub-section 1 */}
          <section className="bg-white p-8 rounded-2xl shadow-md border-l-8 border-terracotta relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-terracotta opacity-[0.03] rounded-full -mr-12 -mt-12"></div>
            <h2 className="text-2xl font-bold text-terracotta mb-4">১. ১৯০১ সালের আদমশুমারি ও মাহিষ্য স্বীকৃতি</h2>
            <div className="prose lg:prose-xl text-stone-700 space-y-4">
              <p>
                বাংলার ইতিহাসে ১৯০১ সালের আদমশুমারি একটি মাইলফলক। এই সময়েই হালিক-কৈবর্ত বা চাষি-কৈবর্তরা সম্মিলিতভাবে 'মাহিষ্য' পরিচয়ের আনুষ্ঠানিক স্বীকৃতি দাবি করেন।
              </p>
              <p>
                তৎকালীন ব্রিটিশ সরকারের নথি অনুযায়ী, এই সম্প্রদায়কে তাদের বীরত্ব এবং কৃষিকাজে অসামান্য অবদানের জন্য একটি স্বতন্ত্র সামাজিক মর্যাদা প্রদান করা হয়। এটি কোনো নতুন নাম নয়, বরং প্রাচীন শাস্ত্রীয় পরিচয়ের আধুনিক পুনরুত্থান।
              </p>
            </div>
          </section>

          {/* Sub-section 2 */}
          <section className="bg-white p-8 rounded-2xl shadow-md border-l-8 border-deep-green relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-deep-green opacity-[0.03] rounded-full -mr-12 -mt-12"></div>
            <h2 className="text-2xl font-bold text-deep-green mb-4">২. অভিন্ন পরিচয়: হেলে, হালিয়া ও চাষি-কৈবর্ত</h2>
            <div className="prose lg:prose-xl text-stone-700 space-y-4">
              <p>
                মাহিষ্য সম্প্রদায়ের মধ্যে বিভিন্ন শাখা বা উপ-গোষ্ঠী থাকলেও তাদের মূল উৎস অভিন্ন। 'হেলে', 'হালিয়া', 'হালিক', 'চাষি-কৈবর্ত' এবং 'দাস কৈবর্ত'—এই সকল নামই আসলে বাংলার ভূমিপুত্র কৃষিজীবী যোদ্ধাদের পরিচয় বহন করে।
              </p>
              <p className="font-semibold italic text-deep-green text-xl p-4 bg-stone-50 rounded-lg border-l-4 border-gold my-6">
                "মাটির টানে, রক্তে একই প্রাণ—আমরা সবাই মাহিষ্য সন্তান।"
              </p>
              <p>
                ঐতিহাসিকভাবে প্রমাণিত যে, এই সকল উপবিভাগ আসলে একই সম্প্রদায়ের ভিন্ন ভিন্ন ভৌগোলিক ও পেশাগত নামকরণ মাত্র। আজ আমাদের লক্ষ্য এই বিভেদ মুছে ফেলে একটি ঐক্যবদ্ধ 'মাহিষ্য' জাতিসত্তা গড়ে তোলা।
              </p>
            </div>
          </section>

          {/* Sub-section 3 */}
          <section className="bg-white p-8 rounded-2xl shadow-md border-l-8 border-gold relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold opacity-[0.05] rounded-full -mr-12 -mt-12"></div>
            <h2 className="text-2xl font-bold text-stone-800 mb-4">৩. মেদিনীপুর, হাওড়া ও হুগলির রাজপরিবার</h2>
            <div className="prose lg:prose-xl text-stone-700 space-y-4">
              <p>
                মাহিষ্যরা কেবল চাষি ছিলেন না, তাঁরা ছিলেন শাসকও। মেদিনীপুরের তমলুক, মহিষাদল এবং হাওড়া ও হুগলির বিভিন্ন রাজপরিবার ও জমিদার বংশ এই মাহিষ্য বীরত্বের সাক্ষ্য বহন করে।
              </p>
              <ul className="list-disc pl-6 space-y-4 marker:text-gold">
                <li><strong>রাজা দিব্য:</strong> পাল বংশের বিরুদ্ধে তাঁর 'কৈবর্ত বিদ্রোহ' বাংলার ইতিহাসে প্রথম সফল গণ-অভ্যুত্থান হিসেবে পরিচিত।</li>
                <li><strong>মেদিনীপুরের বীরত্ব:</strong> ভারতের স্বাধীনতা আন্দোলনে মাহিষ্য সম্প্রদায়ের ত্যাগ ও লড়াই আজও অবিস্মরণীয়।</li>
              </ul>
            </div>
          </section>
        </div>

        <div className="mt-20 text-center p-12 bg-stone-100 rounded-[3rem] border-2 border-dashed border-stone-300">
           <img 
            src="https://api.fal.ai/storage/v1/master/artifacts/6561f5da-6c99-4467-975a-5264047c6a0c/picsart_25-02-12_18-40-02-867.png" 
            alt="Historical Heritage" 
            className="mx-auto h-48 w-48 object-contain mb-8 grayscale hover:grayscale-0 transition-all duration-500"
          />
          <p className="text-stone-500 italic text-lg font-light">"আমাদের পূর্বপুরুষদের লড়াই আজ আমাদের এগিয়ে যাওয়ার শক্তি।"</p>
        </div>
      </div>
    </div>
  );
};

export default History;
