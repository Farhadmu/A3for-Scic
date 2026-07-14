import Link from 'next/link';
import { FaBriefcase, FaChartLine, FaShieldAlt, FaUsers, FaRocket } from 'react-icons/fa';

const services = [
  {
    title: 'Brand Identity Design',
    category: 'Design',
    price: '$180',
    rating: 4.9,
    freelancer: 'Mina Clarke',
  },
  {
    title: 'Full-Stack Web Development',
    category: 'Development',
    price: '$650',
    rating: 4.8,
    freelancer: 'Aiden Brooks',
  },
  {
    title: 'SEO Growth Strategy',
    category: 'Marketing',
    price: '$220',
    rating: 5.0,
    freelancer: 'Liam Ortiz',
  },
];

const categories = ['Design', 'Development', 'Marketing', 'Writing', 'Video'];

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 35%), radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.2), transparent 25%)' }} />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">Trusted by 10k+ creators</span>
            <h1 className="mt-8 text-5xl font-black tracking-tight sm:text-6xl">Connect with premium freelancers for growth, design, and product launches.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-200">SkillBridge makes it easy to hire qualified talent, manage projects, and scale your service marketplace with trust and transparency.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/explore" className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">Explore Services</Link>
              <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white transition hover:border-sky-300 hover:text-sky-200">How it works</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span key={category} className="rounded-full bg-slate-800/70 px-4 py-2 text-sm font-medium text-slate-200">{category}</span>
              ))}
            </div>
          </div>
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {services.map((service) => (
              <article key={service.title} className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-2xl bg-sky-500/10 px-3 py-1 text-sm font-semibold text-sky-200">{service.category}</span>
                  <span className="text-sm text-slate-200">★ {service.rating}</span>
                </div>
                <h2 className="mt-5 text-xl font-semibold text-white">{service.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">A premium service package designed to accelerate your brand with polished execution and measurable results.</p>
                <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-200">
                  <span>{service.freelancer}</span>
                  <span className="rounded-full bg-slate-800/70 px-3 py-1 font-semibold">{service.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Featured services</span>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">Handpicked projects for every team.</h2>
            <p className="mt-4 max-w-xl text-lg text-slate-600">Browse a curated selection of services built for product launches, conversion design, marketing campaigns, and trusted long-term growth.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{service.category}</span>
                  <span>★ {service.rating}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-600">Expert support with dependable delivery and a finished strategy you can launch immediately.</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{service.price}</span>
                  <Link href="/explore" className="text-sm font-semibold text-primary">View details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { icon: FaShieldAlt, title: 'Trusted professionals', description: 'Every freelancer is reviewed and verified before joining SkillBridge.' },
            { icon: FaRocket, title: 'Fast onboarding', description: 'Launch new service deployments in days with a streamlined workflow.' },
            { icon: FaUsers, title: 'Collaborative teams', description: 'Work with talent that communicates clearly and delivers on time.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <item.icon className="text-3xl text-primary" />
              <h3 className="mt-5 text-2xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="rounded-[2rem] bg-primary/5 p-10 text-slate-950 shadow-sm lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Stay ahead</p>
            <h2 className="mt-3 text-3xl font-bold">Get marketplace updates and new freelancer launches.</h2>
            <p className="mt-4 max-w-2xl text-slate-600">Subscribe to our newsletter for weekly insights about service growth, UX trends, and platform improvements.</p>
          </div>
          <form className="mt-8 flex flex-col gap-3 sm:mt-0 sm:flex-row">
            <input className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-900 shadow-sm" placeholder="Enter your email" />
            <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
