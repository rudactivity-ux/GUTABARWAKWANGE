/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  HelpCircle,
  Mail,
  Phone,
  FileText,
  Send,
  Check,
  HeartHandshake,
  Heart,
  BookOpen,
  Church,
  Sparkles,
  MapPin,
  Clock,
  ExternalLink,
  Users,
  Shield,
  CreditCard,
  Flame,
  Cross
} from 'lucide-react';
import confetti from 'canvas-confetti';
import revSaraImg from '../assets/images/rev_sara_niyigena.jpg';

interface LegalAndSupportProps {
  initialTab?: 'ABOUT' | 'SUPPORT' | 'GUIDELINES' | 'GIVING' | 'FAQ' | 'TERMS';
}

export const LegalAndSupport: React.FC<LegalAndSupportProps> = ({ initialTab = 'ABOUT' }) => {
  const { adminSettings, currentUser, users } = useApp();
  const [activeTab, setActiveTab] = useState<'ABOUT' | 'SUPPORT' | 'GUIDELINES' | 'GIVING' | 'FAQ' | 'TERMS'>(initialTab);

  // Support ticket form
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('TECHNICAL');
  const [message, setMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  // Giving simulation
  const [donationAmount, setDonationAmount] = useState('5000');
  const [donationMethod, setDonationMethod] = useState('MOMO');
  const [donationPhone, setDonationPhone] = useState('0788000000');
  const [donationSuccess, setDonationSuccess] = useState(false);

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setTicketSent(true);
    setSubject('');
    setMessage('');
    confetti({ particleCount: 25 });
  };

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault();
    setDonationSuccess(true);
    confetti({ particleCount: 35 });
    setTimeout(() => setDonationSuccess(false), 6000);
  };

  const leadershipTeam = [
    {
      name: 'Rev. Sara NIYIGENA',
      role: 'Umuyobozi Mukuru & Umushumba',
      church: 'ADEPR Kigali / Urusengero rw\'Amasengesho',
      image: revSaraImg,
      bio: 'Umukozi w\'Imana ufite umuhamagaro wo gukangurira itorero gusenga, kugarukira Ijambo ry\'Imana no kwita ku banyantege nke.'
    },
    {
      name: 'Pastor David Mugisha',
      role: 'Umwigisha w\'Ijambo & Pastoral Counselor',
      church: 'Zion Temple Celebration Center',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      bio: 'Umushumba ukunda kwigisha inyigisho z\'ubuzima bwo mu mwuka no guhugura imiryango y\'abakirisito.'
    },
    {
      name: 'Grace Uwase Uwera',
      role: 'Umuyobozi w\'Amasengesho & Live Ministry',
      church: 'Restoration Church Kimisagara',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      bio: 'Umuvugabutumwa uyobora amasengesho yo mugitondo n\'amasengesho yo kwingingira abarwayi.'
    },
    {
      name: 'Marie-Claire Mukantwari',
      role: 'Umwanditsi w\'Inyigisho (Chief Devotional Writer)',
      church: 'Anglican Church of Rwanda (EAR)',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      bio: 'Inzobere mu gusobanura Bibiliya no kwandika inyigisho z\'umunsi zizamura ukwizera kw\'abakirisito.'
    }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0E2C58] to-[#1E4D8C] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/20 space-y-3 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Church className="h-4 w-4" />
          <span>GUTABARWAKWANGE • Umuryango w'Abizera</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif">
          Abo Turibo & Ubufasha bw'Urubuga
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
          Urubuga rwa gikirisito ruhuza abakirisito mu gusoma Ijambo ry'Imana, gusengera hamwe, no kubaka ubumwe burangwa n'urukundo rwa Kristo (Zaburi 121:1-2).
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'ABOUT', label: '📖 Abo Turibo (About Us)' },
          { id: 'SUPPORT', label: '💬 Twandikire (Support Ticket)' },
          { id: 'GIVING', label: '🎁 Amaturo & Inkunga (Giving)' },
          { id: 'GUIDELINES', label: '🛡️ Amahame y\'Urukundo (Guidelines)' },
          { id: 'FAQ', label: '❓ Ibibazo Bikunze Kubazwa (FAQ)' },
          { id: 'TERMS', label: '📜 Amategeko n\'Amabwiriza (Terms)' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`legal-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 0: ABO TURIBO (ABOUT US) */}
      {activeTab === 'ABOUT' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Main Leadership Hero: Rev. Sara NIYIGENA */}
          <div className="bg-white dark:bg-[#0A182E] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-[#123A73] rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
                  <img
                    src={revSaraImg}
                    alt="Rev. Sara NIYIGENA"
                    className="relative w-48 h-60 sm:w-56 sm:h-72 object-cover rounded-2xl shadow-xl border-2 border-white dark:border-slate-800"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 rounded-xl bg-slate-950/85 backdrop-blur-sm text-center text-[11px] font-bold text-amber-300 border border-amber-500/30">
                    Rev. Sara NIYIGENA
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="font-serif font-black text-lg text-slate-900 dark:text-white">
                    Rev. Sara NIYIGENA
                  </h3>
                  <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    Umuyobozi Mukuru & Umushumba
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    ADEPR Kigali / Urusengero rw'Amasengesho
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-900 dark:text-amber-300 text-xs font-black">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>Ubutumwa bw'Umwungeri Mukuru</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-900 dark:text-white leading-tight">
                  "Murakaza neza kuri GUTABARWAKWANGE, aho imitima ikirira mu Mwuka no mu Kuri."
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  GUTABARWAKWANGE yavutse ku mutima wo kwegereza Abakirisito bose Ijambo ry'Imana ryo muri Bibiliya Yera, kubaka umuyoboro w'amasengesho adatuza, no gufasha buri wese kumenya ko gutabarwa kwacu guturuka ku Mana yaremye ijuru n'isi.
                </p>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-2 border-amber-500 pl-3">
                  "Ndamburira amaso yanjye ku misozi; gutabarwa kwanjye kuzaturuka he? Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n'isi." — Zaburi 121:1-2
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold">
                  <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                    🙏 Amasengesho 24/7
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                    📖 Bibiliya Yera mu Kinyarwanda
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                    ❤️ Ubumwe bw'Itorero
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vision, Mission and Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Iyerekwa (Vision)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Kubona umuryango w'abakirisito ukomeye mu Ijambo ry'Imana, wunze ubumwe mu masengesho no kubana neza mu rukundo rwa Kristo mu Rwanda no ku isi yose.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Ubutumwa bwacu (Mission)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Kwamamaza ubutumwa bwiza bwa Yesu Kristo dukoresheje ikoranabuhanga rigezweho, korohereza abantu gusoma Bibiliya no gusengerana nta vangura.
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Indangagaciro (Core Values)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Ukwizera kutajegajega, Ukuri k'Ijambo, Kwicisha bugufi, Urukundo no Kwitangira abababaye n'abafite intege nke.
              </p>
            </div>
          </div>

          {/* Pastoral & Advisory Team */}
          <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif font-extrabold text-base text-slate-900 dark:text-white">
                  Komite Nyobozi n'Abashumba (Pastoral Team)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Abakozi b'Imana bitangiye kuyobora no kwita ku buzima bw'umwuka kuri uru rubuga
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              {leadershipTeam.map((leader, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800 text-center space-y-2.5 flex flex-col items-center"
                >
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-amber-400/50 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                      {leader.name}
                    </h4>
                    <p className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      {leader.role}
                    </p>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {leader.church}
                    </p>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight line-clamp-3">
                    {leader.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: SUPPORT TICKET */}
      {activeTab === 'SUPPORT' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="md:col-span-2 bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Ohereza Ubutumwa ku Bashinzwe Ubufasha n'Amasengesho
            </h3>

            {ticketSent && (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>Ubutumwa bwawe bwakiriwe neza! Tuzagusubiza vuba binyuze kuri email cyangwa telephone yawe.</span>
              </div>
            )}

            <form onSubmit={handleSendTicket} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ubwoko bw'Ikibazo (Category)
                </label>
                <select
                  id="support-category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold focus:outline-none border border-transparent focus:border-amber-400"
                >
                  <option value="TECHNICAL">Ikibazo cya Tekiniki (Bug/Error)</option>
                  <option value="PRAYER_ASSISTANCE">Gusengerwa no Kwakira Umwungeri (Pastoral Counseling)</option>
                  <option value="ACCOUNT">Konti yanjye (Account/Login)</option>
                  <option value="SUGGESTION">Igitekerezo cyo kunoza urubuga (Feedback)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Umutwe w'Ubutumwa (Subject)
                </label>
                <input
                  id="support-subject-input"
                  type="text"
                  required
                  placeholder="Urugero: Nkeneye gusengerwa..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none border border-transparent focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ubutumwa Bwimbitse (Message)
                </label>
                <textarea
                  id="support-message-input"
                  rows={4}
                  required
                  placeholder="Sobanura neza ikibazo cyangwa ubufasha wifuza..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none border border-transparent focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                id="submit-support-ticket-btn"
                className="w-full py-3 rounded-xl bg-[#123A73] hover:bg-[#0A2246] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Ohereza Ubutumwa</span>
              </button>
            </form>
          </div>

          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              Aho Wadusanga & Twandikire
            </h3>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <span>{adminSettings.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{adminSettings.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                <span>Kigali, Rwanda (KN 5 Rd, Nyarugenge)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-blue-500 shrink-0" />
                <span>Amasaha y'Amasengesho: 24/7 Non-stop</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 border border-amber-500/20">
              <span className="font-bold text-amber-900 dark:text-amber-300 block flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span>Umurongo w'Amasengesho:</span>
              </span>
              <p>
                Rev. Sara NIYIGENA n'itsinda ry'abashumba biteguye kugusengera no kukugira inama mu Mwuka Wera igihe cyose.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GIVING & OFFERINGS */}
      {activeTab === 'GIVING' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6 animate-in fade-in duration-200">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-900 dark:text-amber-300 text-xs font-black mb-2">
              <Heart className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>Gushyigikira Ububwiriza bw'Ijambo</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-slate-900 dark:text-white">
              Gutanga Amaturo, Icyacumi & Inkunga y'Ivugabutumwa
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              "Buri wese atange nk'uko yagambiriye mu mutima we, atagononwa cyangwa atabihatiwe; kuko Imana ikunda utanga anezerewe." — 2 Abakorinto 9:7
            </p>
          </div>

          {donationSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>Imana iguhe umugisha mwinshi! Ituro ryawe ryakiriwe neza ku gushyigikira umurimo w'Imana.</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form onSubmit={handleDonation} className="space-y-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Tanga ku Buryo Bwihuse (MoMo / Card)
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Umubare w'Amafaranga (RWF)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {['2000', '5000', '10000', '20000', '50000'].map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setDonationAmount(amt)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        donationAmount === amt
                          ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 border-transparent shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {parseInt(amt).toLocaleString()} RWF
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  placeholder="Andika andi mafaranga..."
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Uburyo bwo Kwishyura
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDonationMethod('MOMO')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      donationMethod === 'MOMO'
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    MTN / Airtel MoMo
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationMethod('CARD')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      donationMethod === 'CARD'
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Visa / Mastercard
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Numero ya Telephone / Konti
                </label>
                <input
                  type="text"
                  value={donationPhone}
                  onChange={(e) => setDonationPhone(e.target.value)}
                  placeholder="0788..."
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Heart className="h-4 w-4 fill-slate-950" />
                <span>Tanga Ituro ({parseInt(donationAmount || '0').toLocaleString()} RWF)</span>
              </button>
            </form>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                  Amakuru ya Banki na MoMo Code
                </h4>
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-400">MoMo Pay Code:</span>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">*182*8*1*123456#</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-400">Izina rya Konti:</span>
                    <span className="font-bold">GUTABARWAKWANGE MINISTRY</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-400">Bank of Kigali (BK):</span>
                    <span className="font-mono font-bold">00045-01234567-89</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Icyitonderwa:</span>
                    <span className="italic">Amaturo yose akoreshwa mu ivugabutumwa.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMMUNITY GUIDELINES */}
      {activeTab === 'GUIDELINES' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed animate-in fade-in duration-200">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span>Amahame y'Urukundo no Kubahana (Christian Community Guidelines)</span>
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">1. Kubahana mu Kuri n'Urukundo rwa Kristo</h4>
              <p>
                Tugomba kuvugana mu rukundo, kwihanganirana no gukomezanya mu byizerwa (Abefeso 4:2, 15).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">2. Gusengera Abandi no Kubabika mu Ibanga</h4>
              <p>
                Ibyifuzo by'amasengesho byasangijwe bigomba gufatwa nk'iby'agaciro kenshi no kutabisakaza ahatabugenewe.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">3. Kwirinda Ibihuha n'Ibinyoma</h4>
              <p>
                Ntitwemera ubutumwa buyobya, ubucuruzi butemewe cyangwa ubutekamutwe. Buri wese abazwa ibyo ashyizeho.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FAQ */}
      {activeTab === 'FAQ' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 animate-in fade-in duration-200">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Ibibazo Bikunze Kubazwa (Frequently Asked Questions)
          </h3>

          <div className="space-y-3 text-xs sm:text-sm">
            {[
              {
                q: 'Ese gukoresha GUTABARWAKWANGE ni ubuntu?',
                a: 'Yego! Gusoma Bibiliya Yera, gusangiza ibyifuzo by\'amasengesho, gukurikirana live prayer no gukoresha AI Pastoral Counselor ni ubuntu ku bakirisito bose.'
              },
              {
                q: 'Nshobora gukoresha Bibiliya ntagira interineti (Offline)?',
                a: 'Yego, Bibiliya ibikwa muri browser yawe bityo ushobora gusoma ibitabo n\'imirongo wigeze gufungura ndetse no ku matelephone atagira interineti ihoraho.'
              },
              {
                q: 'Ninde uyobora GUTABARWAKWANGE?',
                a: 'GUTABARWAKWANGE iyobowe na Rev. Sara NIYIGENA afatanyije n\'itsinda ry\'abashumba n\'abavugabutumwa bo mu matorero atandukanye mu Rwanda.'
              },
              {
                q: 'Ni gute nshobora gutangiza itsinda ryo gusenga?',
                a: 'Jya mu gace ka "Amatsinda (Communities)" hanyuma usabe gutangiza itsinda rishya cyangwa ufatanye n\'abandi.'
              }
            ].map((faq, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                <h4 className="font-bold text-slate-900 dark:text-white">
                  {faq.q}
                </h4>
                <p className="text-slate-600 dark:text-slate-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: TERMS */}
      {activeTab === 'TERMS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-in fade-in duration-200">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Amategeko Agenga Imitunganyirize y'Urubuga (Terms of Service)
          </h3>
          <p>
            GUTABARWAKWANGE yiyemeje kurinda amakuru y'abanyamuryango bayo mu buryo bwizewe hakurikijwe amategeko mpuzamahanga yo kurinda amakuru bwite (Data Privacy).
          </p>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-850 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white">Umutekano w'Ibyifuzo by'Amasengesho</h4>
            <p>
              Ibyifuzo byose by'amasengesho ushyizeho biba bifite amahitamo yo kuba ibanga (Private) cyangwa kugaragara ku muryango wose (Public). Abashinzwe ubuyobozi bitondera cyane kubaha uburenganzira bwa buri wese.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
