"use client";

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const chartData = [
  { name: 'Design', services: 6 },
  { name: 'Development', services: 10 },
  { name: 'Marketing', services: 4 },
  { name: 'Writing', services: 3 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: services = [], isLoading } = useQuery(['my-services'], async () => {
    const response = await api.get('/services/mine');
    return response.data;
  });

  const totalServices = isLoading ? 'Loading…' : services.length;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Dashboard</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Welcome back{user ? `, ${user.name}` : ''}</h1>
          <p className="mt-3 text-sm text-slate-600">Manage your services, track listings, and grow your freelance marketplace presence.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/items/add" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Add Service</Link>
          <Link href="/items/manage" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Manage Services</Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total services</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{totalServices}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Active orders</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">8</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total earnings</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">$12.4k</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Average rating</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">4.8</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">My published services</h2>
          {isLoading ? (
            <p className="mt-4 text-slate-600">Loading your services…</p>
          ) : !services.length ? (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
              You haven’t added any services yet.
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {services.map((service: any) => (
                <li key={service._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{service.title}</p>
                      <p className="text-sm text-slate-500">{service.category} • ${service.price}</p>
                    </div>
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-sm text-slate-700">{service.rating?.toFixed(1) ?? '4.8'}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <p>Add new services to capture more client requests and grow your revenue streams.</p>
            <p>Manage your listings and remove outdated offerings anytime.</p>
            <p>Use the marketplace pages to find inspiration from other top-rated freelancers.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Service category trends</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="services" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}
