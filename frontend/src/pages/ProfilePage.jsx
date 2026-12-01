import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const save = () => updateProfile({ name, phone });
  return <div className="max-w-xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold">My Profile</h1><div className="mt-6 space-y-4"><label className="block">Name<input value={name} onChange={e => setName(e.target.value)} className="block mt-1 w-full border rounded p-3" /></label><label className="block">Phone<input value={phone} onChange={e => setPhone(e.target.value)} className="block mt-1 w-full border rounded p-3" /></label><p>Email: {user?.email}</p><button onClick={save} className="px-5 py-3 rounded-xl bg-brand-600 text-white font-bold">Save Profile</button></div></div>;
}
