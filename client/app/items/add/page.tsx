"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const categories = ['Design', 'Development', 'Marketing', 'Writing', 'Video'];
const experiences = ['Beginner', 'Intermediate', 'Expert'];

export default function AddServicePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [price, setPrice] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('7 days');
  const [experienceLevel, setExperienceLevel] = useState(experiences[2]);
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      router.push('/login');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await api.post('/services', {
        title,
        category,
        price: Number(price),
        deliveryTime,
        experienceLevel,
        shortDescription,
        fullDescription,
        skills: skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        image: 'https://via.placeholder.com/540x360',
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to add service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [router, user]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-20 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Create a new service</h1>
        <p className="mt-2 text-sm text-slate-600">Publish a high-quality listing and attract clients across the marketplace.</p>
        {error && <div className="mt-6 rounded-3xl bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Service title</label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Category</label>
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Experience level</label>
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={experienceLevel}
                onChange={(event) => setExperienceLevel(event.target.value)}
              >
                {experiences.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Price</label>
              <input
                type="number"
                min="1"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Delivery estimate</label>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
                value={deliveryTime}
                onChange={(event) => setDeliveryTime(event.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Short description</label>
            <textarea
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none"
              rows={3}
              value={shortDescription}
              onChange={(event) => setShortDescription(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Full details</label>
            <textarea
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none"
              rows={5}
              value={fullDescription}
              onChange={(event) => setFullDescription(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Skills / tags</label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 focus:border-primary focus:outline-none"
              placeholder="e.g. Figma, React, SEO"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              required
            />
          </div>
          <button
            className="w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-600"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Publishing…' : 'Publish service'}
          </button>
        </form>
      </div>
    </main>
