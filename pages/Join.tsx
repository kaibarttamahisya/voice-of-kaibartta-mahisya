
import React, { useState } from 'react';

const Join: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    guardianName: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    village: '',
    postOffice: '',
    policeStation: '',
    district: '',
    pinCode: '',
    occupation: '',
    reference: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Generate Reference Number
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    // Format: VKM/DDHHmmMM/YYYY
    const refNo = `VKM/${day}${hours}${minutes}${month}/${year}`;

    // Construct Email Body
    const subject = `Membership Application: ${formData.name} District:${formData.district}`;
    const body = `MARK THIS EMAIL AS SENT TO COMPLETE REGISTRATION
    
Membership Application
--------------------------------
Reference No: ${refNo}
Date: ${now.toLocaleDateString()}
--------------------------------

PERSONAL DETAILS
Name: ${formData.name}
Guardian: ${formData.guardianName}
DOB: ${formData.dob}
Gender: ${formData.gender}
Occupation: ${formData.occupation}

CONTACT DETAILS
Phone (WhatsApp): ${formData.phone}
Email: ${formData.email}

ADDRESS DETAILS
Village/Street: ${formData.village}
Post Office: ${formData.postOffice}
Police Station: ${formData.policeStation}
District: ${formData.district}
Pin Code: ${formData.pinCode}
State: West Bengal

ADDITIONAL INFO
Reference: ${formData.reference}
Message:
${formData.message}

--------------------------------
Declaration: I hereby declare that the details furnished above are true and correct to the best of my knowledge and belief.
--------------------------------
`;

    // Redirect to Email Client
    window.location.href = `mailto:helehaliachasikaibartta@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    alert(`Registration Started! Reference No: ${refNo}\nPlease send the email that opens up to complete the process.`);
  };

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Information Column */}
          <div className="space-y-8">
            <h1 className="text-4xl font-bold text-deep-green">আমাদের সাথে যুক্ত হোন</h1>
            <p className="text-lg text-stone-700 leading-relaxed">
              মাহিষ্য আন্দোলনের একজন সক্রিয় সদস্য হিসেবে আপনিও আমাদের সাথে যোগ দিতে পারেন। আপনার নাম নথিভুক্ত করুন এবং আমাদের পরবর্তী উদ্যোগগুলো সম্পর্কে জানতে থাকুন।
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-gold/20 p-3 rounded-full">
                  <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                <div>
                  <h3 className="font-bold">ডিজিটাল ঐক্য</h3>
                  <p className="text-sm text-stone-500">অনলাইন প্ল্যাটফর্মের মাধ্যমে সবার সাথে যোগাযোগ।</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-terracotta/20 p-3 rounded-full">
                  <svg className="w-6 h-6 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                </div>
                <div>
                  <h3 className="font-bold">সচেতনতা প্রচার</h3>
                  <p className="text-sm text-stone-500">অধিকার ও সংরক্ষণ নিয়ে সাধারণ পরিবারগুলোকে সচেতন করা।</p>
                </div>
              </div>
            </div>

            <div className="bg-stone-200 p-8 rounded-3xl border-2 border-dashed border-stone-400">
              <h3 className="text-xl font-bold mb-4">Facebook Feed (Coming Soon)</h3>
              <div className="h-64 bg-stone-300 rounded-xl flex items-center justify-center text-stone-500">
                <p>Social Media Feed Integration Area</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <h2 className="text-2xl font-bold mb-8 text-stone-800">Registration Form</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">আপনার নাম (Full Name)</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">পিতা/অভিভাবকের নাম (Father/Guardian)</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.guardianName}
                  onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">জন্ম তারিখ (Date of Birth)</label>
                <input
                  type="date"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">লিঙ্গ (Gender)</label>
                <select
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">ফোন নম্বর (WhatsApp No.)</label>
                <input
                  type="tel"
                  required
                  placeholder="Provide WhatsApp Number"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">ইমেইল (Email)</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Address Details */}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">গ্রাম/রাস্তা (Village/Street)</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">পোস্ট অফিস (Post Office)</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.postOffice}
                  onChange={(e) => setFormData({ ...formData, postOffice: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">থানা (Police Station)</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.policeStation}
                  onChange={(e) => setFormData({ ...formData, policeStation: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">জেলা (District)</label>
                <select
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                >
                  <option value="">Select District</option>
                  <option value="Alipurduar">Alipurduar</option>
                  <option value="Bankura">Bankura</option>
                  <option value="Birbhum">Birbhum</option>
                  <option value="Cooch Behar">Cooch Behar</option>
                  <option value="Dakshin Dinajpur">Dakshin Dinajpur</option>
                  <option value="Darjeeling">Darjeeling</option>
                  <option value="Hooghly">Hooghly</option>
                  <option value="Howrah">Howrah</option>
                  <option value="Jalpaiguri">Jalpaiguri</option>
                  <option value="Jhargram">Jhargram</option>
                  <option value="Kalimpong">Kalimpong</option>
                  <option value="Kolkata">Kolkata</option>
                  <option value="Malda">Malda</option>
                  <option value="Murshidabad">Murshidabad</option>
                  <option value="Nadia">Nadia</option>
                  <option value="North 24 Parganas">North 24 Parganas</option>
                  <option value="Paschim Bardhaman">Paschim Bardhaman</option>
                  <option value="Paschim Medinipur">Paschim Medinipur</option>
                  <option value="Purba Bardhaman">Purba Bardhaman</option>
                  <option value="Purba Medinipur">Purba Medinipur</option>
                  <option value="Purulia">Purulia</option>
                  <option value="South 24 Parganas">South 24 Parganas</option>
                  <option value="Uttar Dinajpur">Uttar Dinajpur</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">পিন কোড (Pin Code)</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.pinCode}
                  onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
                />
              </div>
            </div>

            {/* Other Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">পেশা (Occupation)</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Reference Name (Optional)</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.reference}
                  onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">অন্যান্য তথ্য/বার্তা (Message)</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-deep-green hover:bg-terracotta text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-1"
            >
              জমা দিন (Register)
            </button>
          </form>
        </div>

      </div>
    </div>
    </div >
  );
};

export default Join;
