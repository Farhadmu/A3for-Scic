"use client";

import Link from 'next/link';
import { useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const fetchMyServices = async () => {
  const response = await api.get('/services/mine');
  return response.data;
};

export default function ManageServicesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: services = [], isLoading, refetch } = useQuery(['my-services'], fetchMyServices);

  const deleteMutation = useMutation(async (serviceId: string) => {
    await api.delete(`/services/${serviceId}`);
  }, {
    onSuccess: () => {
      refetch();
    },
  });

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [router, user]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Manage services</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Your published services</h1>
        </div>
        <Link href="/items/add" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Add new service</Link>
      </div>

      {isLoading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">Loading your services…</div>
      ) : !services.length ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">You have no published services yet.</div>
      ) : (
        <div className="space-y-4">
          {services.map((service: any) => (
            <div key={service._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{service.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{service.category} • ${service.price} • {service.deliveryTime}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => router.push(`/services/${service._id}`)}
                    className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    View
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(service._id)}
                    className="rounded-full bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
