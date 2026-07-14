"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { ServiceItem } from '@/types';

const fetchServices = async () => {
  const response = await api.get('/services', { params: { limit: '24' } });
  return response.data.services as ServiceItem[];
};

export default function ServicesPage() {
  const [search, setSearch] = useState('');
  const { data: services = [], isLoading } = useQuery(['services-list'], fetchServices);

  const visibleServices = services.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase()) ||
    service.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">All services</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Browse the SkillBridge marketplace</h1>
        </div>
        <input
          className="w-full max-w-sm rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-900 shadow-sm focus:border-primary focus:outline-none"
          placeholder="Search services"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">Loading services…</div>
      ) : !visibleServices.length ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">No services found.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleServices.map((service) => (
            <article key={service._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="rounded-3xl bg-slate-100 p-10 text-center text-sm font-semibold text-slate-500">Preview</div>
              <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate-500">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{service.category}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">{service.deliveryTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">{service.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.shortDescription}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
                <span>By freelancer</span>
                <span>★ {service.rating.toFixed(1)}</span>
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-lg font-semibold text-slate-900">${service.price}</span>
                <Link href={`/services/${service._id}`} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Details</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
