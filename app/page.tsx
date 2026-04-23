import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-Yellow-50">
      <h1 className="text-3xl font-bold mb-8">Medical Lab Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/medicaltests" className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition text-center">
          <h2 className="text-xl font-bold text-blue-600">Medical Tests</h2>
          <p className="text-gray-500">View and Export Reports</p>
        </Link>
        <Link href="/uom" className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition text-center">
          <h2 className="text-xl font-bold text-green-600">Units (UOM)</h2>
          <p className="text-gray-500">Manage Measurement Units</p>
        </Link>
        <Link href="/testcategories" className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition text-center">
          <h2 className="text-xl font-bold text-purple-600">Categories</h2>
          <p className="text-gray-500">Manage Test Groups</p>
        </Link>
      </div>
    </div>
  );
}