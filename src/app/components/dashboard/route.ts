import { NextResponse } from 'next/server';
import { allProducts } from './products';

export async function GET() {
  let totalProducts = 0;
  try {
    // Counts the total number of products from the centralized data source.
    totalProducts = allProducts.length;
  } catch (error) {
    console.error("Failed to fetch total products:", error);
    return NextResponse.json({ error: "Failed to fetch total products" }, { status: 500 });
  }

  return NextResponse.json({ total: totalProducts });
}
