import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  ShieldCheck,
  Mail,
  Phone,
  Building,
  Save,
  ArrowRightLeft,
  DollarSign,
  Package,
  Heart,
  ShoppingBag,
  UserPlus,
  RotateCcw,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProfilePage = () => {
  const {
    currentUser,
    users,
    switchUser,
    registerDemoUser,
    updateUserProfile,
    myListedProducts,
    myPurchases,
    mySales,
    wishlist,
    resetAllDemoData,
    addToast
  } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    college: currentUser?.college || '',
    role: currentUser?.role || ''
  });

  // New Student Sign Up Form State
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'Campus University',
    role: 'Student (Year 2)'
  });

  if (!currentUser) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center border border-slate-200/90 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#ea580c] flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Sign in to View Profile</h2>
          <p className="text-xs text-slate-500">
            Access your campus student profile, listed products, and completed sales.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link to="/login" className="px-6 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl text-xs font-bold shadow-md transition-all inline-block">
              Sign In with Student Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUserProfile(profileData);
    setIsEditing(false);
  };

  const handleRegisterNewUser = (e) => {
    e.preventDefault();
    if (!newUserData.name.trim() || !newUserData.email.trim()) {
      addToast('Please enter your name and email', 'warning');
      return;
    }
    registerDemoUser(newUserData);
    setShowNewUserModal(false);
    setNewUserData({ name: '', email: '', phone: '', college: 'Campus University', role: 'Student (Year 2)' });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Profile Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-orange-500/20"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">{currentUser.name}</h1>
                <ShieldCheck className="w-5 h-5 text-emerald-600" title="Verified Campus Student" />
              </div>
              <p className="text-sm text-slate-600 font-medium">{currentUser.role || 'Campus Student'}</p>
              <p className="text-xs text-slate-400">{currentUser.college || 'University Campus'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 border border-slate-200 hover:border-[#ea580c] bg-white text-slate-700 text-xs font-bold rounded-xl transition-all shadow-2xs cursor-pointer"
            >
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>

            <button
              onClick={() => setShowNewUserModal(true)}
              className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create New Demo Student</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link to="/dashboard?tab=listings" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-orange-400 transition-all shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold uppercase">Listed Products</span>
              <Package className="w-4 h-4 text-[#ea580c]" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{myListedProducts.length}</div>
            <span className="text-[11px] text-[#ea580c] font-medium">Manage Listings →</span>
          </Link>

          <Link to="/dashboard?tab=purchases" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-400 transition-all shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold uppercase">My Purchases</span>
              <ShoppingBag className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{myPurchases.length}</div>
            <span className="text-[11px] text-blue-700 font-medium">View Purchases →</span>
          </Link>

          <Link to="/wishlist" className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-rose-400 transition-all shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold uppercase">Saved Products</span>
              <Heart className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{wishlist.length}</div>
            <span className="text-[11px] text-rose-700 font-medium">Open Saved Items →</span>
          </Link>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold uppercase">Total Sales</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-600 mt-2">
              ₹{(currentUser.totalSalesValue || mySales.reduce((acc, c) => acc + (c.price || 0), 0)).toLocaleString('en-IN')}
            </div>
            <span className="text-[11px] text-slate-400">{mySales.length} items sold</span>
          </div>
        </div>

        {/* Profile Edit Form or Details */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-6">
            Student Account Details
          </h2>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">University / College Campus</label>
                <input
                  type="text"
                  value={profileData.college}
                  onChange={(e) => setProfileData({ ...profileData, college: e.target.value })}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Department / Degree</label>
                <input
                  type="text"
                  value={profileData.role}
                  onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Contact Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Save Profile Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 max-w-xl text-xs sm:text-sm">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Student Name</span>
                <span className="font-bold text-slate-900">{currentUser.name}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">University Email</span>
                <span className="font-mono text-slate-800">{currentUser.email}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Campus Location</span>
                <span className="font-bold text-slate-900">{currentUser.college || 'Partner University'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Contact Number</span>
                <span className="font-bold text-slate-900">{currentUser.phone || '+91 99000 11223'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Campus Verification</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Student ID
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Switch Demo Student Accounts */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Switch Demo Student Account</h3>
              <p className="text-xs text-slate-500">
                Simulate different buyers and sellers to test messaging, price negotiation, and campus orders.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {users.map(u => (
              <button
                key={u.id}
                onClick={() => switchUser(u.id)}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  u.id === currentUser.id
                    ? 'border-[#ea580c] bg-orange-50/40 ring-1 ring-[#ea580c]'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                }`}
              >
                <img src={u.avatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 truncate">{u.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{u.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* New User Modal */}
      {showNewUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <h3 className="font-bold text-slate-900 text-base mb-1">Create Student Profile</h3>
            <p className="text-xs text-slate-500 mb-4">Add a new campus student to test buying and selling.</p>

            <form onSubmit={handleRegisterNewUser} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Student Full Name</label>
                <input
                  type="text"
                  value={newUserData.name}
                  onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                  placeholder="e.g., Ananya Sharma"
                  required
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Campus Email</label>
                <input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="e.g., ananya.s@campus.edu"
                  required
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={newUserData.phone}
                  onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewUserModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl"
                >
                  Create Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
