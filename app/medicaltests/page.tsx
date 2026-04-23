"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase'; 
import { utils, writeFile } from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // 1. Fixed this import

export default function MedicalTestsPage() {
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch data on page load
  useEffect(() => {
    async function fetchTests() {
      const { data, error } = await supabase
        .from('medicaltests')
        .select(`
          name,
          normalmin,
          normalmax,
          testcategories ( name ),
          uom ( name )
        `);

      if (error) {
        console.error("Error fetching data:", error);
      } else {
        setTests(data || []);
      }
      setLoading(false);
    }

    fetchTests();
  }, []);

  // 2. Download Excel Logic
  const downloadExcel = () => {
    const tableData = tests.map(t => ({
      "Test Name": t.name,
      "Category": t.testcategories?.name || 'N/A', 
      "Unit": t.uom?.name || 'N/A',               
      "Min": t.normalmin,
      "Max": t.normalmax
    }));
    
    const worksheet = utils.json_to_sheet(tableData);
    const workbook = utils.book_new();
    utils.book_append_sheet(workbook, worksheet, "Medical Tests");
    writeFile(workbook, "MedicalTests.xlsx");
  };

  // 3. Download PDF Logic
  const downloadPDF = () => {
    const doc = new jsPDF();
    
    doc.text("Medical Test Report", 14, 15);

    // 2. Fixed the call to autoTable
    autoTable(doc, {
      startY: 20,
      head: [['Test Name', 'Category', 'Unit', 'Min', 'Max']],
      body: tests.map(t => [
        t.name, 
        t.testcategories?.name || 'N/A', 
        t.uom?.name || 'N/A', 
        t.normalmin, 
        t.normalmax
      ]),
    });

    doc.save("MedicalTests.pdf");
  };

  if (loading) return <div className="p-8 font-sans">Loading Medical Tests...</div>;

  return (
    <div className="p-8 font-sans">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Medical Tests Management</h1>
        <div className="flex gap-4">
          <button 
            onClick={downloadExcel} 
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition"
          >
            Download Excel
          </button>
          <button 
            onClick={downloadPDF} 
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
          >
            Download PDF
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3 text-left font-semibold">Test Name</th>
              <th className="p-3 text-left font-semibold">Category</th>
              <th className="p-3 text-left font-semibold">Unit</th>
              <th className="p-3 text-left font-semibold">Min</th>
              <th className="p-3 text-left font-semibold">Max</th>
            </tr>
          </thead>
          <tbody>
            {tests.length > 0 ? (
              tests.map((test, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{test.name}</td>
                  <td className="p-3">{test.testcategories?.name || 'N/A'}</td>
                  <td className="p-3">{test.uom?.name || 'N/A'}</td>
                  <td className="p-3">{test.normalmin}</td>
                  <td className="p-3">{test.normalmax}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500 italic">
                  No data found in the database.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}