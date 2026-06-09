import React from 'react';

export default function LuxuryLanding() {
  return (
    <div className="bg-white text-black min-h-screen font-serif selection:bg-amber-200">
      {/* --- 导航栏：极致简约 --- */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-baseline z-50 mix-blend-difference text-white">
        <div className="text-2xl tracking-[0.3em] font-light cursor-pointer">L'ESSENCE</div>
        <div className="flex gap-12 text-xs tracking-widest uppercase font-sans font-light">
          <a href="#" className="hover:opacity-50 transition-opacity">Shop</a>
          <a href="#" className="hover:opacity-50 transition-opacity">Collections</a>
          <a href="#" className="hover:opacity-50 transition-opacity">Cart (0)</a>
        </div>
      </nav>

      {/* --- 首屏：留白美学 --- */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl md:text-8xl font-extralight tracking-tighter leading-tight">
          SILENCE IS <br /> 
          <span className="italic ml-12">LUXURY</span>
        </h1>
        <div className="mt-24 w-px h-24 bg-black animate-bounce"></div>
      </section>

      {/* --- 产品展示区：非对称网格 --- */}
      <section className="px-8 py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8">
          
          {/* 产品 1 - 大图偏移 */}
          <div className="col-span-12 md:col-span-7 group cursor-pointer">
            <div className="overflow-hidden bg-gray-100 aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
                alt="luxury bag"
              />
            </div>
            <div className="mt-4 flex justify-between text-xs tracking-widest uppercase font-sans">
              <span className="font-light">Limited Edition Bag</span>
              <span className="opacity-60">$4,200</span>
            </div>
          </div>

          {/* 产品 2 - 小图居中/偏移 */}
          <div className="col-span-12 md:col-span-4 md:mt-32 group cursor-pointer">
            <div className="overflow-hidden bg-gray-100 aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
                alt="watch"
              />
            </div>
            <div className="mt-4 flex justify-between text-xs tracking-widest uppercase font-sans">
              <span className="font-light">Chronograph Gold</span>
              <span className="opacity-60">$12,800</span>
            </div>
          </div>

          {/* 产品 3 - 宽度中等 */}
          <div className="col-span-12 md:col-span-5 group cursor-pointer md:-mt-12">
            <div className="overflow-hidden bg-gray-100 aspect-[3/4]">
              <img 
                src="https://images.unsplash.com/photo-1543163521-1bf539c55d65?auto=format&fit=crop&w=800" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
                alt="shoes"
              />
            </div>
            <div className="mt-4 flex justify-between text-xs tracking-widest uppercase font-sans">
              <span className="font-light">Leather Loafers</span>
              <span className="opacity-60">$1,100</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- 页脚：极致收尾 --- */}
      <footer className="p-24 border-t border-gray-100 text-center">
        <p className="text-[10px] tracking-[0.5em] uppercase opacity-40 font-sans">
          © 2024 L'ESSENCE STUDIO. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
