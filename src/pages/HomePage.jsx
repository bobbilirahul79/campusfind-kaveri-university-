import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Backpack,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  Droplets,
  FilePlus2,
  HandHeart,
  Headphones,
  HelpCircle,
  KeyRound,
  Mail,
  MapPin,
  Package,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Watch,
} from 'lucide-react';
import { getSafeItemView, usePortal } from '../context/PortalContext';
import { CATEGORY_META, ITEM_CATEGORIES } from '../lib/constants';
import ItemCard from '../components/ItemCard';
import ItemDetailModal from '../components/ItemDetailModal';
import ClaimModal from '../components/ClaimModal';

const CATEGORY_ICONS = {
  'Mobile phones': Smartphone,
  Bags: Backpack,
  'Books and notebooks': BookOpen,
  'ID cards': CreditCard,
  Keys: KeyRound,
  Wallets: Wallet,
  Watches: Watch,
  Earphones: Headphones,
  'Water bottles': Droplets,
  'Other belongings': Package,
};

export default function HomePage() {
  const { lostItems, foundItems, currentUser, pushToast } = usePortal();
  const navigate = useNavigate();

  const [heroSearch, setHeroSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [claimItem, setClaimItem] = useState(null);
  const [helpForm, setHelpForm] = useState({ name: '', email: '', message: '' });

  const allItems = useMemo(() => {
    const combined = [...lostItems, ...foundItems]
      .filter((item) => item.isApproved && item.status !== 'Closed')
      .map((item) => getSafeItemView(item, currentUser));
    return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [lostItems, foundItems, currentUser]);

  const recentItems = allItems.slice(0, 6);

  const categoryCounts = useMemo(() => {
    const counts = {};
    ITEM_CATEGORIES.forEach((c) => (counts[c] = 0));
    allItems.forEach((item) => {
      if (counts[item.category] !== undefined) counts[item.category] += 1;
    });
    return counts;
  }, [allItems]);

  const returnedCount = useMemo(
    () => [...lostItems, ...foundItems].filter((i) => i.status === 'Returned').length,
    [lostItems, foundItems]
  );

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : '/browse');
  };

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    if (!helpForm.name.trim() || !helpForm.email.trim() || !helpForm.message.trim()) {
      pushToast('Please fill out all fields in the help inquiry form.', 'error');
      return;
    }
    pushToast('Help inquiry sent to Kaveri University Lost & Found Desk!');
    setHelpForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden campus-gradient text-white">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-purple-200" />
                CampusFind – Kaveri University Official Portal
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
                Lost Something? Find It Here!
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                Kaveri University’s centralized digital lost-and-found portal connecting students,
                faculty, and campus security to report missing belongings, log found items, and
                safely verify ownership.
              </p>

              {/* Prominent CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/report-lost"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-blue-800 shadow-xl shadow-blue-950/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  <FilePlus2 className="h-4 w-4 text-rose-600" />
                  Report Lost Item
                </Link>

                <Link
                  to="/report-found"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/35 bg-purple-700/70 px-6 py-3.5 text-sm font-extrabold text-white shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:bg-purple-600"
                >
                  <HandHeart className="h-4 w-4 text-emerald-300" />
                  Report Found Item
                </Link>
              </div>

              {/* Hero Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-8 flex max-w-xl items-center rounded-2xl border border-white/25 bg-white p-1.5 shadow-2xl"
              >
                <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search belongings (e.g., AirPods, wallet, ID card, library)..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl campus-gradient px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-95 sm:text-sm"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Right Stats Highlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-purple-200">
                  Live Campus Recovery Snapshot
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-2xl font-extrabold">{lostItems.length}</p>
                    <p className="mt-0.5 text-xs text-blue-100">Lost Reports Logged</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-2xl font-extrabold">{foundItems.length}</p>
                    <p className="mt-0.5 text-xs text-blue-100">Found Items Held</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-2xl font-extrabold">{returnedCount}</p>
                    <p className="mt-0.5 text-xs text-blue-100">Safely Returned</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-2xl font-extrabold">100%</p>
                    <p className="mt-0.5 text-xs text-blue-100">PII Privacy Protected</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-950/25 px-3.5 py-2.5 text-xs text-blue-100">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    Admin-verified claim workflow ensures belongings return only to rightful owners.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Item Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
              Browse by Category
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Item Categories
            </h2>
          </div>
          <Link
            to="/browse"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-purple-600"
          >
            View All Items <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {ITEM_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category] || Package;
            const gradient = CATEGORY_META[category]?.color || 'from-blue-500 to-purple-600';
            return (
              <button
                key={category}
                type="button"
                onClick={() => navigate(`/browse?category=${encodeURIComponent(category)}`)}
                className="group flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm transition group-hover:scale-105`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                  {category}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {categoryCounts[category] || 0} active listings
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Reported Lost & Found Items */}
      <section className="bg-slate-100/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Latest Campus Updates
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Recently Reported Lost &amp; Found Items
              </h2>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
            >
              Search &amp; Filter All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onView={setSelectedItem}
                onClaim={setClaimItem}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
            Simple &amp; Secure Recovery Workflow
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            How CampusFind Works
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Designed for Kaveri University to eliminate social media spam and protect student
            privacy at every step.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Report Lost or Found',
              desc: 'Submit item details, campus location, date, and photograph while private clues stay hidden.',
              icon: FilePlus2,
              accent: 'bg-blue-50 text-blue-700',
            },
            {
              step: '02',
              title: 'Search & Match',
              desc: 'Filter items by category, building, or status. Admins flag potential matches and notify owners.',
              icon: Search,
              accent: 'bg-purple-50 text-purple-700',
            },
            {
              step: '03',
              title: 'Submit Claim Proof',
              desc: 'Rightful owners submit non-public identifying traits (engravings, contents, wallpaper) to claim.',
              icon: HandHeart,
              accent: 'bg-indigo-50 text-indigo-700',
            },
            {
              step: '04',
              title: 'Verify & Recover',
              desc: 'Kaveri Admin verifies ownership, approves the claim, and updates the status to Returned.',
              icon: CheckCircle2,
              accent: 'bg-emerald-50 text-emerald-700',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-xs font-extrabold text-slate-300">STEP {card.step}</span>
                <div
                  className={`mt-3 flex h-12 w-12 items-center justify-center rounded-2xl ${card.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact & Help Section */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50 shadow-lg">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                <HelpCircle className="h-3.5 w-3.5" /> Campus Support &amp; Help Desk
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Need Assistance Recovering an Item?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                High-value items such as laptops, ID cards, wallets, and mobile phones handed in at
                campus buildings are transferred to the Kaveri University Custody Desk.
              </p>

              <div className="mt-6 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <p className="font-bold">Student Affairs &amp; Gate 1 Security Office</p>
                    <p className="text-xs text-slate-500">
                      Ground Floor, Administrative Block, Kaveri University Campus
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-purple-600" />
                  <span className="text-xs sm:text-sm">
                    <strong>Desk Hours:</strong> Mon – Sat, 8:30 AM to 6:30 PM (24/7 Security Gate
                    Drop-off)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-blue-600" />
                  <span className="text-xs sm:text-sm">+91 (080) 2845-9000 (Ext. 214)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-purple-600" />
                  <span className="text-xs sm:text-sm">lostfound@kaveri.edu.in</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleHelpSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6"
            >
              <h3 className="text-base font-extrabold text-slate-900">
                Send a Quick Help Inquiry
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Questions about pickup hours or urgent ID card recovery? Message the campus desk.
              </p>
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={helpForm.name}
                  onChange={(e) => setHelpForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your Full Name"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  value={helpForm.email}
                  onChange={(e) => setHelpForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="University Email (@kaveri.edu.in)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
                <textarea
                  rows={3}
                  value={helpForm.message}
                  onChange={(e) => setHelpForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Describe how our desk can help you..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl campus-gradient px-5 py-2.5 text-sm font-bold text-white shadow transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" /> Send Message to Campus Desk
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-100/70 py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
              Frequently Asked Questions
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Questions &amp; Answers
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'Who can use CampusFind?',
                a: 'Any Kaveri University student, faculty, or staff member with a university email can register and use the portal.',
              },
              {
                q: 'How do I report a lost item?',
                a: 'Go to Report a Lost Item, fill in the item details, location, and photograph, then submit. Your personal details stay private.',
              },
              {
                q: 'How do I claim a found item?',
                a: 'Browse found items, open an item&rsquo;s details, and click Submit Claim Request. Describe identifying details only you would know.',
              },
              {
                q: 'Are my personal details visible publicly?',
                a: 'No. Your email, university ID, and private verification clues are hidden from public listings. Only authorized admins can access them.',
              },
              {
                q: 'Where do I collect my item?',
                a: 'Approved items can be collected at the Office of Student Affairs &amp; Gate 1 Security Desk during desk hours with your KU ID.',
              },
              {
                q: 'How long are reports kept active?',
                a: 'Reports remain active until the item is returned, closed, or archived by an administrator.',
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm"
              >
                <button
                  className="flex w-full items-center justify-between px-5 py-4 text-left bg-slate-50 hover:bg-blue-50 transition"
                >
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <span className="text-purple-600">+</span>
                </button>
                <div className="border-t border-slate-100 px-5 py-3 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onRequestClaim={(item) => {
          setSelectedItem(null);
          setClaimItem(item);
        }}
      />
      <ClaimModal item={claimItem} onClose={() => setClaimItem(null)} />
    </div>
  );
}
