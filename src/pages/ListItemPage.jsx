import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import {
  Tag,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  DollarSign,
  MapPin,
  Calendar,
  Layers,
  Save,
  Trash2,
  Eye,
  Plus,
  X
} from 'lucide-react';

const SAMPLE_PHOTO_PRESETS = [
  {
    name: 'Scientific Calculator',
    url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics'
  },
  {
    name: 'Campus Bicycle',
    url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop&q=80',
    category: 'Bicycles & Vehicles'
  },
  {
    name: 'Engineering Textbooks',
    url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
    category: 'Books & Study Materials'
  },
  {
    name: 'Over-Ear Headphones',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics'
  },
  {
    name: 'Study Desk Chair',
    url: 'https://images.unsplash.com/photo-1580481077197-74620023a9d9?w=800&auto=format&fit=crop&q=80',
    category: 'Furniture'
  },
  {
    name: 'Badminton Racket Set',
    url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format&fit=crop&q=80',
    category: 'Sports Equipment'
  },
  {
    name: 'Formal Blazer',
    url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80',
    category: 'Clothing & Fashion'
  },
  {
    name: 'Backpack / Laptop Bag',
    url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories'
  }
];

export const ListItemPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const { products, addProduct, updateProduct, deleteProduct, currentUser, addToast } = useApp();

  const isEditing = Boolean(editId);
  const existingProduct = isEditing ? products.find(p => p.id === editId) : null;

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Electronics',
    price: '',
    originalPrice: '',
    condition: 'Good',
    negotiable: true,
    image: '',
    galleryUrls: '',
    location: currentUser?.college || 'Central Campus Library',
    description: '',
    specifications: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill if editing
  useEffect(() => {
    if (existingProduct) {
      setFormData({
        title: existingProduct.title || '',
        category: existingProduct.category || 'Electronics',
        price: existingProduct.price || '',
        originalPrice: existingProduct.originalPrice || '',
        condition: existingProduct.condition || 'Good',
        negotiable: existingProduct.negotiable !== undefined ? existingProduct.negotiable : true,
        image: existingProduct.image || '',
        galleryUrls: existingProduct.gallery ? existingProduct.gallery.join('\n') : '',
        location: existingProduct.location || '',
        description: existingProduct.description || '',
        specifications: existingProduct.specifications ? existingProduct.specifications.join('\n') : ''
      });
    }
  }, [existingProduct]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSelectPreset = (preset) => {
    setFormData(prev => ({
      ...prev,
      image: preset.url,
      category: preset.category || prev.category
    }));
    if (errors.image) {
      setErrors(prev => ({ ...prev, image: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Product title is required';
    if (!formData.category) errs.category = 'Please choose a category';
    if (!formData.price || Number(formData.price) <= 0) {
      errs.price = 'Enter a valid selling price in ₹';
    }
    if (!formData.image.trim()) {
      errs.image = 'Provide an image URL or choose a preset photo';
    }
    if (!formData.location.trim()) {
      errs.location = 'Campus location is required for in-person meetup';
    }
    if (!formData.description.trim() || formData.description.length < 15) {
      errs.description = 'Provide a description (at least 15 characters)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please fix the highlighted errors before submitting', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const specificationsList = formData.specifications
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);

      const additionalImages = formData.galleryUrls
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);

      const gallery = [formData.image, ...additionalImages.filter(url => url !== formData.image)];

      const productPayload = {
        title: formData.title.trim(),
        category: formData.category,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice) || 0,
        condition: formData.condition,
        negotiable: Boolean(formData.negotiable),
        image: formData.image.trim(),
        gallery,
        location: formData.location.trim(),
        description: formData.description.trim(),
        specifications: specificationsList.length > 0 ? specificationsList : [
          `Condition: ${formData.condition}`,
          'Inspected and ready for campus pickup',
          'Verified university student seller'
        ]
      };

      if (isEditing) {
        await updateProduct(editId, productPayload);
        navigate(`/product/${editId}`);
      } else {
        const created = await addProduct(productPayload);
        navigate(`/product/${created.id}`);
      }
    } catch (err) {
      addToast('Error saving product listing: ' + err.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to permanently delete "${existingProduct?.title}"?`)) {
      await deleteProduct(editId);
      navigate('/dashboard?tab=listings');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to={isEditing ? `/product/${editId}` : '/dashboard?tab=listings'}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#ea580c] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEditing ? 'Cancel Edit' : 'Back to Dashboard'}</span>
          </Link>

          {isEditing && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Listing</span>
            </button>
          )}
        </div>

        {/* Page Title Card */}
        <div className="bg-[#0b2546] rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-64 h-64 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ea580c] uppercase tracking-wider bg-orange-500/20 px-3 py-1 rounded-full">
                Campus Marketplace
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-2">
                {isEditing ? 'Edit Product Listing' : 'Sell an Item on Campus'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                List unused semester books, electronics, bicycles, notes, furniture or accessories. Connect directly with fellow students for safe in-person campus handovers.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white/10 px-4 py-3 rounded-2xl border border-white/10 text-xs">
              <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
              <span>100% Free • No Commission</span>
            </div>
          </div>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card 1: Product Basics */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
              <Tag className="w-5 h-5 text-[#ea580c]" />
              <span>Product Details</span>
            </h2>

            {/* Title */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Product Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Casio fx-991EX ClassWiz Scientific Calculator"
                className={`w-full text-xs sm:text-sm bg-slate-50 border rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.title ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
            </div>

            {/* Category & Condition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Item Condition <span className="text-rose-500">*</span>
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Like New">Like New (Flawless, barely used)</option>
                  <option value="Good">Good (Minor cosmetic wear, fully working)</option>
                  <option value="Fair">Fair (Noticeable wear, functional)</option>
                  <option value="Used">Used (Old or heavily used, working)</option>
                </select>
              </div>
            </div>

            {/* Price & Original Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Selling Price (₹) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="999"
                    className={`w-full text-xs sm:text-sm bg-slate-50 border rounded-xl p-3 pl-8 font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                      errors.price ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                    }`}
                  />
                </div>
                {errors.price && <p className="text-xs text-rose-500 mt-1">{errors.price}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Original Retail Price (₹) <span className="text-slate-400 font-normal">(Optional, shows % OFF)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-sm">₹</span>
                  <input
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleChange}
                    placeholder="1800"
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 pl-8 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>

            {/* Negotiable Toggle */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-900 block">Allow Price Negotiation</span>
                <span className="text-[11px] text-slate-500">
                  Allow interested campus buyers to propose offer prices in chat
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="negotiable"
                  checked={formData.negotiable}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ea580c]"></div>
              </label>
            </div>
          </div>

          {/* Card 2: Photos */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
              <ImageIcon className="w-5 h-5 text-[#ea580c]" />
              <span>Product Photos</span>
            </h2>

            {/* Primary Image URL */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Main Image URL <span className="text-rose-500">*</span>
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-..."
                className={`w-full text-xs sm:text-sm bg-slate-50 border rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.image ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {errors.image && <p className="text-xs text-rose-500 mt-1">{errors.image}</p>}
            </div>

            {/* Quick Presets */}
            <div>
              <span className="text-xs font-bold text-slate-700 block mb-2">
                Or select a high-quality preset photo:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SAMPLE_PHOTO_PRESETS.map((preset, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => handleSelectPreset(preset)}
                    className={`relative rounded-xl overflow-hidden border-2 text-left transition-all p-1.5 group cursor-pointer ${
                      formData.image === preset.url
                        ? 'border-[#ea580c] ring-2 ring-orange-500/20 bg-orange-50/30'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 mb-1.5">
                      <img src={preset.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-[11px] font-bold text-slate-800 truncate">{preset.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{preset.category}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Additional gallery URLs */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Additional Gallery Photos (Optional, one URL per line)
              </label>
              <textarea
                name="galleryUrls"
                rows={2}
                value={formData.galleryUrls}
                onChange={handleChange}
                placeholder="https://... (photo 2)&#10;https://... (photo 3)"
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          {/* Card 3: Location & Description */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
              <MapPin className="w-5 h-5 text-[#ea580c]" />
              <span>Campus Meetup Location & Details</span>
            </h2>

            {/* Handover location */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Campus Pickup Location <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Central Library Lobby / Hostel 4 Common Room"
                className={`w-full text-xs sm:text-sm bg-slate-50 border rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.location ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {errors.location && <p className="text-xs text-rose-500 mt-1">{errors.location}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Description & Reason for Selling <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your item, how long you used it, why you're selling it, any accessories included..."
                className={`w-full text-xs sm:text-sm bg-slate-50 border rounded-xl p-3 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.description ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                }`}
              />
              {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
            </div>

            {/* Key Features / Specifications */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Key Features & What's Included (One per line)
              </label>
              <textarea
                name="specifications"
                rows={3}
                value={formData.specifications}
                onChange={handleChange}
                placeholder="e.g.,&#10;Includes original packaging box&#10;Purchased 6 months ago&#10;Original charging cable and case included"
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:flex-1 py-4 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-950/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Publishing Listing...' : (isEditing ? 'Save Listing Changes' : 'Publish Product to Campus Marketplace')}</span>
            </button>

            <Link
              to="/dashboard?tab=listings"
              className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-100 text-slate-700 rounded-2xl font-bold text-sm border border-slate-200 text-center transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ListItemPage;
