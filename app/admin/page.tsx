'use client';

import { useState, useEffect } from 'react';
import { Product, ApiResponse } from '@/types/product';
import { Category } from '@/types/category';
import { Stats } from '@/types/stats';
import { createProductAction, updateProductAction, deleteProductAction } from '@/app/actions/products';
import { getStatsAction } from '@/app/actions/stats';
import CategoryBarChart from '@/components/CategoryBarChart';
import Modal from '@/components/Modal';
import { Package, DollarSign, Users, Tags, Calendar, Plus, Edit2, Trash2, TrendingUp, CreditCard } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [formFields, setFormFields] = useState({
    nombre: '',
    precio: '',
    descripcion: '',
    categoryId: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchStats();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data: ApiResponse<Product[]> = await res.json();
      if (data.success) setProducts(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data: ApiResponse<Category[]> = await res.json();
      if (data.success) setCategories(data.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const result = await getStatsAction();
      if (result.success) setStats(result.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.append('nombre', formFields.nombre);
    formData.append('precio', formFields.precio);
    formData.append('descripcion', formFields.descripcion);
    if (formFields.categoryId) formData.append('categoryId', formFields.categoryId);
    if (imageFile) formData.append('imagen', imageFile);

    try {
      const result = editingId
        ? await updateProductAction(editingId, formData)
        : await createProductAction(formData);

      if (!result.success) {
        setError(result.message || 'Ocurrió un error');
        return;
      }

      setFormFields({ nombre: '', precio: '', descripcion: '', categoryId: '' });
      setImageFile(null);
      setEditingId(null);
      setShowForm(false);
      fetchProducts();
      fetchStats();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Ocurrió un error');
    }
  };

  const handleEdit = (product: Product) => {
    setFormFields({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
      categoryId: product.categoryId ? String(product.categoryId) : '',
    });
    setImageFile(null);
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      const result = await deleteProductAction(id);
      if (result.success) {
        fetchProducts();
        fetchStats();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCancel = () => {
    setFormFields({ nombre: '', precio: '', descripcion: '', categoryId: '' });
    setImageFile(null);
    setEditingId(null);
    setShowForm(false);
    setError(null);
  };

  const editingProduct = editingId ? products.find((p) => p.id === editingId) : null;

  if (loading) {
    return <div className="text-center text-gray-500 py-12">Cargando ...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back, <span className="font-light">Sujon</span></h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
            <Calendar size={16} className="text-gray-500" />
            <span className="text-sm text-gray-600 font-medium">29 Jun, 2025 - 29 August, 2025</span>
          </div>
          <button
            onClick={() => {
              handleCancel();
              setShowForm(true);
            }}
            className="flex items-center gap-2 bg-white text-gray-800 px-4 py-2 rounded-full border border-gray-100 text-sm font-semibold shadow-sm hover:bg-gray-50 transition-colors"
          >
            <Plus size={16} />
            Nuevo Producto
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* VISA Card - Highlight Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 font-medium text-sm">Total Valor Inventario</h3>
            <div className="p-2 bg-gray-50 rounded-xl">
              <TrendingUp size={16} className="text-gray-400" />
            </div>
          </div>
          
          <div className="bg-emerald-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-600/20 mb-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
            <div className="flex justify-between items-center mb-6 relative z-10">
              <span className="font-bold tracking-wider text-lg">VISA</span>
              <CreditCard size={20} className="opacity-80" />
            </div>
            <p className="text-emerald-100 text-xs mb-1 relative z-10">Valor Total</p>
            <h2 className="text-3xl font-bold relative z-10">S/ {stats?.totalValue?.toFixed(2) ?? '0.00'}</h2>
            <div className="flex justify-between mt-6 text-xs text-emerald-100 font-medium tracking-widest relative z-10">
              <span>**** 9090</span>
              <span>EXP 09/26</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-auto pt-2">
            <div>
              <p className="text-xs text-gray-400 mb-1">Ingresos semanales</p>
              <p className="text-xl font-bold text-gray-900">+3,945 USD</p>
            </div>
            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
              +12.8%
            </span>
          </div>
        </div>

        {/* Engagement Rate (Chart) */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 flex flex-col lg:col-span-1">
           <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gray-50 rounded-lg">
                <Tags size={16} className="text-gray-500" />
              </div>
              <h3 className="text-gray-900 font-semibold text-sm">Productos por Categoría</h3>
            </div>
          </div>
          <div className="flex-1 min-h-[200px]">
             <CategoryBarChart data={stats?.productsByCategory ?? []} />
          </div>
        </div>

        {/* Secondary Stats Column */}
        <div className="flex flex-col gap-6">
           {/* Total Products */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 flex-1 flex flex-col justify-center relative overflow-hidden">
             <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-500 font-medium text-sm">Total Productos</h3>
                <div className="p-2 bg-gray-50 rounded-xl">
                  <Package size={16} className="text-gray-400" />
                </div>
             </div>
             <p className="text-4xl font-bold text-gray-900 mt-2">{stats?.totalProducts ?? '0'}</p>
             <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-emerald-50/50 to-transparent"></div>
          </div>

          {/* Users & Categories split */}
          <div className="flex gap-4 flex-1">
             <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={16} className="text-gray-400" />
                  <h3 className="text-gray-500 font-medium text-xs">Usuarios</h3>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers ?? '0'}</p>
             </div>
             <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <Tags size={16} className="text-gray-400" />
                  <h3 className="text-gray-500 font-medium text-xs">Categorías</h3>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalCategories ?? '0'}</p>
             </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">Catálogo de productos</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="pb-3 font-medium">Nombre</th>
                <th className="pb-3 font-medium">Categoría</th>
                <th className="pb-3 font-medium">Precio</th>
                <th className="pb-3 font-medium">Estado</th>
                <th className="pb-3 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${API_URL.replace('/api', '')}${product.imageUrl}`}
                          alt={product.nombre}
                          className="w-10 h-10 object-cover rounded-xl"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                          <Package size={20} />
                        </div>
                      )}
                      <span className="font-semibold text-gray-900">{product.nombre}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-500">
                    {product.Category?.nombre || 'Sin categoría'}
                  </td>
                  <td className="py-4 text-gray-900 font-medium">
                    S/ {product.precio}
                  </td>
                  <td className="py-4">
                    <span className="flex items-center gap-1.5 text-emerald-600 font-medium text-xs bg-emerald-50 px-2.5 py-1 rounded-full w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Disponible
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)} 
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                   <td colSpan={5} className="py-8 text-center text-gray-500">
                      No hay productos registrados. Crea uno nuevo para empezar.
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Modal for Add/Edit */}
      <Modal 
        isOpen={showForm} 
        onClose={handleCancel} 
        title={editingId ? 'Editar producto' : 'Nuevo producto'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Nombre del producto</label>
            <input
              type="text"
              required
              value={formFields.nombre}
              onChange={(e) => setFormFields({ ...formFields, nombre: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-900 text-sm font-medium"
              placeholder="Ej: Zapatillas Nike"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Precio (S/)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formFields.precio}
                onChange={(e) => setFormFields({ ...formFields, precio: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-900 text-sm font-medium"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Categoría</label>
              <select
                value={formFields.categoryId}
                onChange={(e) => setFormFields({ ...formFields, categoryId: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-900 text-sm font-medium"
              >
                <option value="">Sin categoría</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Descripción</label>
            <textarea
              rows={3}
              value={formFields.descripcion}
              onChange={(e) => setFormFields({ ...formFields, descripcion: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-gray-900 text-sm font-medium resize-none"
              placeholder="Detalles del producto..."
            />
          </div>

          <div>
             <label className="block text-xs font-medium text-gray-500 mb-1">Imagen</label>
             <div className="flex items-center gap-4">
               {editingProduct?.imageUrl && !imageFile && (
                 // eslint-disable-next-line @next/next/no-img-element
                 <img
                   src={`${API_URL.replace('/api', '')}${editingProduct.imageUrl}`}
                   alt={editingProduct.nombre}
                   className="w-16 h-16 object-cover rounded-xl"
                 />
               )}
               <input
                 type="file"
                 accept="image/*"
                 onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                 className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition-all cursor-pointer"
               />
             </div>
          </div>

          {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-xl">{error}</p>}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-3.5 rounded-2xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
            >
              {editingId ? 'Guardar Cambios' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
