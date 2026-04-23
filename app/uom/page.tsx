"use client";
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

// CRITICAL: Ensure it says 'export default function'
export default function UOMPage() {
  const [uoms, setUoms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUoms() {
      const { data, error } = await supabase
        .from('uom')
        .select('*');
      
      if (error) {
        console.error("Error fetching UOM:", error);
      } else {
        setUoms(data || []);
      }
      setLoading(false);
    }
    fetchUoms();
  }, []);

  if (loading) return <div className="p-8">Loading Units...</div>;

  return (
    <div className="p-8 font-sans">
      <h1 className="text-2xl font-bold mb-6">Units of Measure (UOM)</h1>
      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left border-b font-semibold">ID</th>
              <th className="p-3 text-left border-b font-semibold">Name</th>
              <th className="p-3 text-left border-b font-semibold">Description</th>
            </tr>
          </thead>
          <tbody>
            {uoms.length > 0 ? (
              uoms.map((u) => (
                <tr key={u.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{u.id}</td>
                  <td className="p-3 font-semibold text-blue-600">{u.name}</td>
                  <td className="p-3 text-gray-600">{u.description}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500 italic">
                  No units found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-6">
        <a href="/" className="text-blue-500 hover:underline">← Back to Dashboard</a>
      </div>
    </div>
  );
}