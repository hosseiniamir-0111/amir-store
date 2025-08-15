// src/pages/HomePage.jsx
import React from "react";
import Header from "../components/Header"; // ایمپورت Header

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* بخش اصلی */}
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-4">به فروشگاه امیر خوش آمدید!</h2>
        <p className="text-lg text-gray-700 mb-6">
          اینجا می‌توانید محصولات ما را مشاهده و خریداری کنید.
        </p>

        {/* نمونه محصولات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-bold text-xl mb-2">محصول ۱</h3>
            <p className="text-gray-600">توضیحات کوتاه محصول</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-bold text-xl mb-2">محصول ۲</h3>
            <p className="text-gray-600">توضیحات کوتاه محصول</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-bold text-xl mb-2">محصول ۳</h3>
            <p className="text-gray-600">توضیحات کوتاه محصول</p>
          </div>
        </div>
      </main>
    </div>
  );
}