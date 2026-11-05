import React from 'react';
import { ExternalLink, Smartphone } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const apps = [
  {
    title: 'BZNS',
    tagline: 'UAE Business App',
    image: '/projects/bzns.webp',
    playStore: 'https://play.google.com/store/apps/details?id=com.bzns.app',
  },
  {
    title: 'Story Mii',
    tagline: 'AI Generated Stories',
    image: '/projects/storymii.webp',
    playStore: 'https://play.google.com/store/apps/details?id=com.storymii&pcampaignid=web_share',
  },
  {
    title: 'Eval Pro AI',
    tagline: 'AI-Powered HR Chatbot',
    image: '/projects/evalpro.webp',
    appStore: 'https://apps.apple.com/pk/app/evalpro-ai/id6469349191',
  },
  {
    title: 'Ask Mama AI',
    tagline: 'Your Baby Care App',
    image: '/projects/askmama.webp',
    appStore: 'https://apps.apple.com/us/app/askmama-ai/id6450673344',
    playStore: 'https://play.google.com/store/apps/details?id=com.renesis.mommy.ai',
  },
  {
    title: 'Beast Mode Soccer+',
    tagline: 'Sports and Soccer',
    image: '/projects/beastmode.webp',
    appStore: 'https://apps.apple.com/us/app/beast-mode-soccer/id1398275434',
    playStore: 'https://play.google.com/store/apps/details?id=com.akkastech.bmsu.bmsu&hl=en&gl=US',
  },
  {
    title: 'Azmi',
    tagline: 'UAE Business App',
    image: '/projects/azmi.webp',
    playStore: 'https://play.google.com/store/apps/details?id=com.azmi.app&hl=en&gl=US',
  },
  {
    title: 'Confidentials Predrinks',
    tagline: 'Buy Vouchers and Redeem Them',
    image: '/projects/predrinks.webp',
    appStore: 'https://apps.apple.com/pk/app/confidentials/id1230985375',
    playStore: 'https://play.google.com/store/apps/details?id=com.predrinks.app&hl=en&gl=US',
  },
  {
    title: 'PreDrinks Scanner',
    tagline: 'Buy Vouchers and Redeem Them',
    image: '/projects/predrinks-scanner.webp',
    appStore: 'https://apps.apple.com/gb/app/confidentials-scanner/id1234556922',
    playStore: 'https://play.google.com/store/apps/details?id=com.predrinks.scannerapp&hl=en_US&gl=US',
  },
  {
    title: 'My Nikah Now',
    tagline: 'Nikah and Marriage',
    image: '/projects/mynikahnow.webp',
    appStore: 'https://apps.apple.com/us/app/mynikahnow/id6451043940',
    playStore: 'https://play.google.com/store/apps/details?id=com.renesistech.my_nikah',
  },
  {
    title: 'Employee Evaluation',
    tagline: 'Evaluation of Employees',
    image: '/projects/employee-evaluation.png',
  },
  {
    title: 'ERP Pack',
    tagline: 'Attendance System',
    image: '/projects/erp-pack.webp',
    playStore: 'https://play.google.com/store/apps/details?id=com.codility.erp_pack',
  },
];

const StoreLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-violet-400 hover:text-violet-300 text-xs font-semibold transition-colors duration-200"
  >
    {children}
    <ExternalLink size={11} />
  </a>
);

const MobileApps = () => (
  <section id="apps" className="py-24">
    <div className="container mx-auto px-6">
      <SectionHeading
        label="Mobile Apps"
        title="Published Apps"
        subtitle="Production mobile applications available on the App Store and Google Play"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {apps.map((app) => (
          <div key={app.title} className="pro-card group flex flex-col overflow-hidden">
            <div className="relative flex items-center justify-center h-72 bg-white/[0.03] border-b border-white/[0.06] p-4">
              <div className="absolute top-3 right-3 flex gap-1.5">
                {app.appStore && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-300">iOS</span>}
                {app.playStore && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-300">Android</span>}
              </div>
              <img
                src={app.image}
                alt={`${app.title} app screenshot`}
                loading="lazy"
                className="max-h-full w-auto object-contain rounded-xl shadow-lg shadow-black/40 transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                  style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)' }}
                >
                  <Smartphone size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white group-hover:text-violet-300 transition-colors">
                    {app.title}
                  </h3>
                  <p className="text-slate-400 text-xs">{app.tagline}</p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap gap-x-5 gap-y-2">
                {app.appStore && <StoreLink href={app.appStore}>App Store</StoreLink>}
                {app.playStore && <StoreLink href={app.playStore}>Google Play</StoreLink>}
                {!app.appStore && !app.playStore && (
                  <span className="text-xs text-slate-500">Private / enterprise app</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MobileApps;
