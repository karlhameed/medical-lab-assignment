"use client";
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function CategoriesPage() {
  const [cats, setCats] = useState<any[]>([]);

  useEffect(() => {
    async function fetchCats() {
      const { data } = await supabase.from('testcategories').select('*');
      if (data) setCats(data);
    }
    fetchCats();
  }, []);

  return (
    <div className="p-8 font-sans">
      <h1 className="text-2xl font-bold mb-6">Medical Test Categories</h1>
      <table className="w-full border shadow-sm rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left border-b">ID</th>
            <th className="p-3 text-left border-b">Category Name</th>
            <th className="p-3 text-left border-b">Description</th>
          </tr>
        </thead>
        <tbody>
          {cats.map((c) => (
            <tr key={c.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{c.id}</td>
              <td className="p-3 font-semibold text-purple-600">{c.name}</td>
              <td className="p-3 text-gray-600">{c.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}