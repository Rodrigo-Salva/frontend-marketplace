import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="text-sm font-medium text-gray-500 hover:text-gray-700 mb-6 inline-flex items-center gap-1"
      >
        &larr; Volver a productos
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-8">
        {product.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${API_URL.replace('/api', '')}${product.imageUrl}`}
            alt={product.nombre}
            className="w-full h-64 object-cover rounded-md mb-6"
          />
        )}

        {product.Category && (
          <p className="text-sm text-gray-500 mb-2">{product.Category.nombre}</p>
        )}

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {product.nombre}
        </h1>
        <p className="text-3xl font-bold text-gray-900 mb-6">
          S/ {product.precio}
        </p>

        {product.descripcion && (
          <div className="prose max-w-none text-gray-600">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Descripción
            </h2>
            <p className="whitespace-pre-line">{product.descripcion}</p>
          </div>
        )}
      </div>
    </div>
  );
}