import React from 'react';

export function Card({ title, count, icon }: { title: string; count: number; icon: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold text-black color-black">{title}</h3>
        <p className="text-3xl font-bold text-black color-black mt-2">{count}</p>
      </div>
    </div>
  );
}