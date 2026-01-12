'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EyeIcon } from 'lucide-react';
import * as XLSX from 'xlsx';

export type DashboardProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  variant: string;
  sizeLabel: string;
  typeLabel: string;
  imageUrl: string;
  href: string;
};

type ProductsTableProps = {
  products: DashboardProduct[];
};

export default function ProductsTable({ products }: ProductsTableProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category)));
    return ['all', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        categoryFilter === 'all' || product.category === categoryFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery) ||
        product.sizeLabel.toLowerCase().includes(normalizedQuery) ||
        product.variant.toLowerCase().includes(normalizedQuery) ||
        product.typeLabel.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [query, categoryFilter, itemsPerPage]);

  const handleExport = useCallback(() => {
    if (filteredProducts.length === 0) {
      alert('No products to export with the current filters.');
      return;
    }

    const exportRows = filteredProducts.map((product, index) => ({
      '#': index + 1,
      Name: product.name,
      Brand: product.brand,
      Size: product.sizeLabel,
      Category: product.category,
      Type: product.typeLabel,
      Format: product.variant,
      Link: product.href,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');
    const filename = `dashboard_products_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, filename);
  }, [filteredProducts]);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
      <div className="flex flex-col gap-4 p-6 border-b border-gray-100 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-black color-black">Product Catalogue</h2>
          <p className="text-sm text-gray-500">
            Showing {filteredProducts.length === 0 ? 0 : startIndex + 1}-
            {Math.min(filteredProducts.length, startIndex + paginatedProducts.length)} of{' '}
            {filteredProducts.length} filtered products ({products.length} total)
          </p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, brand, or format..."
              className="w-auto rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm 
              text-gray-700 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none 
              focus:ring-2 focus:ring-gray-900/10 md:w-50"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All categories' : category}
              </option>
            ))}
          </select>
          <select
            value={itemsPerPage}
            onChange={(event) => setItemsPerPage(Number(event.target.value))}
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
          >
            {[10, 20, 40, 80].map((size) => (
              <option key={size} value={size}>
                {size} / page
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleExport}
            disabled={filteredProducts.length === 0}
            className="rounded border border-grey-900 px-4 py-2 text-xs 
            font-semibold 
             uppercase tracking-wide text-white  bg-blue-900 transition hover:bg-gray-900 
             hover:text-white disabled:cursor-not-allowed disabled:border-gray-200
              disabled:text-gray-400"
          >
            Export Excel
          </button>
        </div>
      </div>

      <div className="overflow-x-auto px-4">
        <table className="min-w-full p-2 divide-y divide-gray-100 text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-xs font-medium uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="p-2">
                Image
              </th>
              <th scope="col" className="p-2">
                Name
              </th>
              <th scope="col" className="p-2">
                Brand
              </th>
              <th scope="col" className="p-2">
                Size
              </th>
              <th scope="col" className="p-2">
                Category
              </th>
              <th scope="col" className="p-2">
                Type
              </th>
              <th scope="col" className="p-2">
                Format
              </th>
              <th scope="col" className="p-2">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {paginatedProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50/60">
                <td className="p-2">
                  <div className="h-14 w-14 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </td>
                <td className="p-2 font-medium text-gray-900">
                  {product.name}
                </td>
                <td className="p-2">
                  <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {product.brand}
                  </span>
                </td>
                <td className="p-2 text-gray-600">{product.sizeLabel}</td>
                <td className="p-2">{product.category}</td>
                <td className="p-2 text-gray-600">{product.typeLabel}</td>
                <td className="p-2 text-gray-600">{product.variant}</td>
                <td className="p-2 text-left">
                  <Link
                    href={product.href}
                    className="inline-flex items-center justify-center rounded-full border border-gray-900 p-2 text-gray-900 transition hover:bg-blue-200 "
                    aria-label={`View ${product.name}`}
                  >
                    <EyeIcon className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-sm text-gray-500"
                >
                  No products found. Try adjusting your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredProducts.length > 0 && (
        <div className="flex flex-col gap-4 border-t border-gray-100 px-6 py-4 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
          <p>
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-700 transition disabled:cursor-not-allowed disabled:text-gray-400"
            >
              Previous
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).slice(0, 5).map((_, index) => {
                const pageNumber = index + 1;
                const isActive = pageNumber === currentPage;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isActive
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
              {totalPages > 5 && <span className="px-2 text-gray-400">…</span>}
            </div>
            <button
              type="button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-700 transition disabled:cursor-not-allowed disabled:text-gray-400"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
