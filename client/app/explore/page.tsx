"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { ServiceItem } from '@/types';

const categories = ['All', 'Design', 'Development', 'Marketing', 'Writing', 'Video'];

const fetchServices = async (query: Record<string, string>) => {
  const response = await api.get('/services', { params: query });
  return response.data;
};

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('createdAt');
  const [page, setPage] = useState(1);

  const queryKey = useMemo(() => ['services', { search, category, sort, page }], [search, category, sort, page]);

  const { data, isLoading } = useQuery(queryKey, () => fetchServices({
    search,
    category,
    sort,
    page: page.toString(),
    limit: '12',
  }), {
    keepPreviousData: true,
  });

  const services: ServiceItem[] = data?.services || [];
  const total = data?.total || 0;
  const pages = data?.pages || 1;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Explore Services</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Discover freelance talent for every project</h1>
          <p className="mt-3 text-sm text-slate-600">Search services by category, skill, price, or rating and find vetted freelancers fast.</p>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">{total} services available</div>
      </div>

      <div className="mb-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4">
        <input
          className="rounded-2xl border border-slate-200 px-4 py-3"
          placeholder="Search by title or skill"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select className="rounded-2xl border border-slate-200 px-4 py-3" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className="rounded-2xl border border-slate-200 px-4 py-3" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
          <option value="createdAt">Newest</option>
          <option value="price_asc">Price: Low to high</option>
          <option value="price_desc">Price: High to low</option>
          <option value="rating">Top rated</option>
        </select>
        <select className="rounded-2xl border border-slate-200 px-4 py-3" value={page} onChange={(event) => setPage(Number(event.target.value))}>
          {Array.from({ length: pages }, (_, idx) => idx + 1).map((pageIndex) => (
            <option key={pageIndex} value={pageIndex}>Page {pageIndex}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {isLoading ? (
          <div className="col-span-full rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">Loading services...</div>
        ) : services.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">No services match your search criteria.</div>
        ) : services.map((service) => (
          <div key={service._id} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="rounded-2xl bg-slate-100 p-10 text-center text-sm font-semibold text-slate-500">Project preview</div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{service.shortDescription}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{service.category}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">{service.deliveryTime}</span>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
              <span>By freelancer</span>
              <span>★ {service.rating.toFixed(1)}</span>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">Starting price</p>
                <p className="text-lg font-semibold text-slate-900">${service.price}</p>
              </div>
              <Link href={`/services/${service._id}`} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">View details</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
