'use client';
import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CollectionList from './components/CollectionList';
import DailyCollectionPage from './components/DailyCollection';
import MahaprasadDonors from './components/MahaprasadDonors';
import BannersList from './components/BannersList';
import TasksTeams from './components/TasksTeams';
import AuthScreen from './components/AuthScreen';
import {
  loadCollections, loadDaily, loadMahaprasad, loadBanners, loadTasks,
  CollectionEntry, DailyCollection, MahaprasadDonor, Banner, Task,
} from './lib/store';
import { getCurrentUser, signOut, AuthUser } from './lib/supabase';

export default function Home() {
  const [user, setUser]               = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [active, setActive]           = useState('dashboard');
  const [collections, setCollections] = useState<CollectionEntry[]>([]);
  const [daily, setDaily]             = useState<DailyCollection[]>([]);
  const [mahaprasad, setMahaprasad]   = useState<MahaprasadDonor[]>([]);
  const [banners, setBanners]         = useState<Banner[]>([]);
  const [tasks, setTasks]             = useState<Task[]>([]);

  useEffect(() => {
    getCurrentUser().then(u => {
      setUser(u);
      setAuthChecked(true);
      if (u) loadData();
    });
  }, []);

  const loadData = () => {
    setCollections(loadCollections());
    setDaily(loadDaily());
    setMahaprasad(loadMahaprasad());
    setBanners(loadBanners());
    setTasks(loadTasks());
  };

  const handleLogin = (u: AuthUser) => {
    setUser(u);
    loadData();
  };

  const handleLogout = async () => {
    await signOut();
    localStorage.removeItem('bmm_demo_session');
    setUser(null);
  };

  // Loading splash
  if (!authChecked) return (
    <div className="flex items-center justify-center h-screen bg-indigo-950">
      <div className="text-center">
        <div className="text-5xl mb-4 animate-pulse">🕉</div>
        <p className="text-amber-400 font-bold text-lg tracking-widest uppercase">Loading…</p>
        <p className="text-indigo-500 text-sm mt-1">Bal Mitra Mandal Bhilad 2026</p>
      </div>
    </div>
  );

  // Auth wall
  if (!user) return <AuthScreen onLogin={handleLogin} />;

  const renderPage = () => {
    switch (active) {
      case 'dashboard':  return <Dashboard collections={collections} daily={daily} mahaprasad={mahaprasad} banners={banners} tasks={tasks} />;
      case 'collection': return <CollectionList data={collections} setData={setCollections} />;
      case 'daily':      return <DailyCollectionPage data={daily} setData={setDaily} />;
      case 'mahaprasad': return <MahaprasadDonors data={mahaprasad} setData={setMahaprasad} />;
      case 'banners':    return <BannersList data={banners} setData={setBanners} />;
      case 'tasks':      return <TasksTeams data={tasks} setData={setTasks} />;
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#F8F7FF' }}>
      <Sidebar active={active} onChange={setActive} user={user} onLogout={handleLogout} />
      <main className="flex-1 overflow-x-hidden">
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px', paddingTop: 72 }} className="md:pt-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
