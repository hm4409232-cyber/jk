/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

type UserRole = 'guest' | 'student' | 'admin';

export default function App() {
  const [role, setRole] = useState<UserRole>('guest');
  const [lang, setLang] = useState<'ur' | 'en'>('ur');

  const toggleLanguage = () => setLang(lang === 'ur' ? 'en' : 'ur');

  const t = {
    bismillah: { ur: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", en: "Bismillah ir-Rahman ir-Raheem" },
    school: { ur: "جامعہ نقشبندیہ باروی رضویہ", en: "Jamia Naqshbandia Barvi Razvia" },
    address: { ur: "چک نمبر 109 گ ب بجاجانوالہ، جڑانوالہ، فیصل آباد", en: "Chak No. 109 GB Bajajanwala, Jaranwala, Faisalabad" }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#1A202C] flex flex-col font-sans" dir="rtl">
      <header className="bg-brand-blue text-white p-6 shadow-lg border-b-4 border-brand-gold text-center">
        <div className="text-sm opacity-80 font-urdu mb-1">{t.bismillah[lang]}</div>
        <h1 className="text-3xl font-bold font-urdu leading-tight">{t.school[lang]}</h1>
        <div className="text-xs opacity-75 font-urdu">{t.address[lang]}</div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto p-6">
        {role === 'guest' && (
          <div className="flex flex-wrap justify-center gap-8 py-10">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-sm text-center">
              <h2 className="text-2xl font-bold mb-6 font-urdu">طالب علم لاگ ان</h2>
              <button 
                onClick={() => setRole('student')}
                className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition"
              >
                لاگ ان / Login
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-sm text-center">
              <h2 className="text-2xl font-bold mb-6 font-urdu">ایڈمن لاگ ان</h2>
              <button 
                onClick={() => setRole('admin')}
                className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition"
              >
                لاگ ان / Login
              </button>
            </div>
          </div>
        )}
        
        {role === 'admin' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold mb-4 font-urdu">ایڈمن ڈیش بورڈ</h2>
                <button onClick={() => setRole('guest')} className="bg-gray-500 text-white px-4 py-2 rounded">Logout</button>
            </div>
        )}

        {role === 'student' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-2xl font-bold mb-4 font-urdu">اسٹوڈنٹ ڈیش بورڈ</h2>
                <button onClick={() => setRole('guest')} className="bg-gray-500 text-white px-4 py-2 rounded">Logout</button>
            </div>
        )}
      </main>

      <footer className="bg-gray-800 text-gray-400 py-3 px-6 flex justify-between items-center text-xs">
        <button onClick={toggleLanguage} className="bg-brand-blue text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-900">🌐 اردو / English</button>
        <p className="font-urdu">تعاون فرمایا: باروی گرافکس فیصل آباد</p>
      </footer>
    </div>
  );
}
