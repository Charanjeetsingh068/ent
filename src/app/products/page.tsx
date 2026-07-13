import React from 'react';
import type { Metadata } from "next";
import ProductsSection from '../../components/ProductsSection';

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col w-full pt-[150px] min-h-screen px-4 md:px-10">
      <ProductsSection />
    </main>
  );
}
