import React from 'react'

function Footer() {
  return (
    <>
       <footer className="mt-12 bg-gray-900 text-gray-300">
 
  <div className="border-b border-gray-700/60">
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Logo + About */}
        <div className="lg:col-span-2">
          <a href="https://bankingkhabar.com/" className="inline-block mb-4">
            <img src="https://bankingkhabar.com/wp-content/uploads/2022/08/logo1-1.jpg" alt="Banking Khabar" className="h-14 w-auto object-contain rounded-lg bg-white/10 px-2 py-1" />
          </a>
          <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-sm">
            Banking Khabar (बैंकिङ खबर) is Nepal's leading financial news portal covering banking, finance, insurance, and capital markets.
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a href="https://www.facebook.com/bankingkhabar.news" target="_blank" className="w-9 h-9 rounded-full bg-gray-700 hover:bg-blue-600 flex items-center justify-center transition-colors">
              <i className="fa-brands fa-facebook-f text-sm" />
            </a>
            <a href="https://www.youtube.com/channel/UCnnnPOH1g0KuO9zxGhX9Gaw/videos" target="_blank" className="w-9 h-9 rounded-full bg-gray-700 hover:bg-red-600 flex items-center justify-center transition-colors">
              <i className="fa-brands fa-youtube text-sm" />
            </a>
            <a href="https://english.bankingkhabar.com/" target="_blank" className="w-9 h-9 rounded-full bg-gray-700 hover:bg-primary flex items-center justify-center transition-colors text-xs font-bold">
              EN
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-accent inline-block" />
            सम्पर्क
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <i className="fa fa-list-alt text-accent mt-0.5 " />
              <span>सूचना विभाग दर्ता नं: २९१/०७३-७४</span>
            </li>
            <li className="flex items-center gap-3">
              <i className="fa fa-phone text-accent " />
              <a href="tel:9851215417" className="hover:text-white transition-colors">9851215417</a>
            </li>
            <li className="flex items-center gap-3">
              <i className="fa fa-phone text-accent flex" />
              <a href="tel:015908911" className="hover:text-white transition-colors">01-5908911</a>
            </li>
            <li className="flex items-start gap-3">
              <i className="fa fa-envelope text-accent mt-0.5 flex" />
              <div>
                <p className="text-gray-500 text-xs mb-0.5">समाचार:</p>
                <a href="mailto:bankingkhabar72@gmail.com" className="hover:text-white transition-colors">bankingkhabar72@gmail.com</a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <i className="fa fa-envelope text-accent mt-0.5 flex" />
              <div>
                <p className="text-gray-500 text-xs mb-0.5">विज्ञापन:</p>
                <a href="mailto:bankingkhabaradv@gmail.com" className="hover:text-white transition-colors">bankingkhabaradv@gmail.com</a>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-accent inline-block" />
            टीम
          </h3>
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Chief Editor</p>
              <p className="text-white font-semibold text-sm">Madhav Nirdosh</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Managing Director</p>
              <p className="text-white font-semibold text-sm">Bishnu GC</p>
            </div>
          
          </div>
        </div>
      </div>
    </div>
  </div>
 
  <div className="bg-black/40">
    <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-gray-500 text-center sm:text-left">
        © 2026 <a href="https://bankingkhabar.com/" className="text-gray-400 hover:text-white transition-colors font-medium">Banking Khabar</a>. All rights reserved.
      </p>
      <a href="https://english.bankingkhabar.com/" target="_blank" className="text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-1">
        <i className="fa fa-globe" /> English Edition
      </a>
    </div>
  </div>
</footer>
    </>
  )
}

export default Footer
