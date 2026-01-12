import React from 'react';
import fs from 'fs';
import path from 'path';

// --- Components ---
import DashboardCards from '../components/dashboard/DashboardCards';
import VisitorTable from '../components/VisitorTable/VisitorTable';
import ProductsTable, { DashboardProduct } from '../components/dashboard/productsTable';
import Sidebar from '../components/dashboard/sidebar';

// --- DATA FETCHING FUNCTIONS ---

// 1. Fetch Visitor Logs (Reads directly from your JSON file)
async function getVisitorLogs() {
  const filePath = path.join(process.cwd(), 'visitor_logs.json');
  
  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const fileContents = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error("Error reading visitor logs:", error);
    return [];
  }
}

// 2. Fetch Products
// (Replace the contents of this function with your actual database call or API fetch)
async function getProducts(): Promise<DashboardProduct[]> {
  // If you have a JSON file for products, use the fs logic above.
  // If you use Prisma, import prisma and run: await prisma.product.findMany(...)
  
  // Returning an empty array for now so the code compiles. 
  // You can populate this with dummy data to test the UI.
  return [
    // Example dummy product to test the table:
    /*
    {
      id: "1",
      name: "Example Rolling Paper",
      brand: "CAGS",
      category: "Rolling Papers",
      variant: "King Size",
      sizeLabel: "110mm",
      typeLabel: "Unbleached",
      imageUrl: "/placeholder.png",
      href: "#"
    }
    */
  ];
}

// --- MAIN PAGE COMPONENT ---

export default async function DashboardPage() {
  // Fetch data on the server
  const visitorLogs = await getVisitorLogs();
  const products = await getProducts();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardCards 
         products={products} 
         visitorLogs={visitorLogs} 
      />
      </div>
      {/* 1. Statistics Cards (Now receives data via props) */}
      
    </div>
  );
}