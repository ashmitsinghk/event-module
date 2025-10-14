"use client";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden px-6 md:px-14">

      {/* ========= DESKTOP FOOTER ========= */}
      <div className="hidden md:flex flex-col justify-between h-[401px]">
        {/* Giant Background Text */}
        <h1
          className="pointer-events-none absolute bottom-[12rem] left-1/2 -translate-x-1/2 text-[10rem] md:text-[24rem] text-white select-none leading-none tracking-tight"
          style={{ zIndex: 0 }}
        >
          evently
        </h1>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-75 max-w-7xl mx-auto top-[15rem]">
          {/* Newsletter Section */}
          <div className="col-span-1 md:col-span-2 -ml-4 md:-ml-16">
            <h2 className="text-lg font-semibold">Subscribe to the</h2>
            <h3 className="text-lg font-semibold">evently Newsletter</h3>
            <p className="text-gray-400 text-[13px] leading-relaxed max-w-md">
              Latest news, musings, announcements
            </p>
            <p className="text-gray-400 text-[13px] leading-relaxed max-w-md">
              and updates direct to your inbox.
            </p>

            <button
              aria-label="Subscribe"
              className="mt-2 inline-flex items-center justify-center w-10 h-6 rounded-full bg-white text-black hover:bg-gray-200 transition"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>

          {/* Links Section */}
          <div className="grid grid-cols-3 col-span-1 md:col-span-2 gap-8 text-[12px]">
            <div>
              <h3 className="text-gray-400 mb-3 font-medium">Products</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-gray-300">D·Sun</a></li>
                <li><a href="#" className="hover:text-gray-300">Glow</a></li>
                <li><a href="#" className="hover:text-gray-300">Calm</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-400 mb-3 font-medium">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-gray-300">About</a></li>
                <li><a href="#" className="hover:text-gray-300">Terms</a></li>
                <li><a href="#" className="hover:text-gray-300">Privacy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-400 mb-3 font-medium">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-gray-300">Support</a></li>
                <li><a href="#" className="hover:text-gray-300">Media Kit</a></li>
                <li><a href="#" className="hover:text-gray-300">Newsletter</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="absolute bottom-6 right-6 bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="19" x2="12" y2="5"></line>
            <polyline points="5 12 12 5 19 12"></polyline>
          </svg>
        </button>

        {/* Bottom center small dot */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neutral-500/60"/>

        {/* Bottom line */}
        <div className="relative z-10 text-center text-gray-500 text-[11px] mt-90">
          © {new Date().getFullYear()} evently & Co. All rights reserved.
        </div>
      </div>

      {/* ========= MOBILE FOOTER ========= */}
      <div className="flex flex-col items-center justify-center text-center  py-12 md:hidden relative">
        {/* Background Text */}
        <h1 className="absolute top-[-3rem] left-1/2 -translate-x-1/2 text-[7rem] text-white select-none leading-none tracking-tight">
          evently
        </h1>

        <div className="grid grid-cols-2 gap-2 mt-10">
        {/* Newsletter */}
        <div className="relative z-10 ">
          <h2 className="text-lg font-semibold">Subscribe to the</h2>
          <h3 className="text-lg font-semibold">evently Newsletter</h3>
          <p className="text-gray-400 text-[13px] leading-relaxed mt-2">
            Get the latest news and updates.
          </p>

          <button
            aria-label="Subscribe"
            className="mt-3 inline-flex items-center justify-center w-10 h-6 rounded-full bg-white text-black hover:bg-gray-200 transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-6 text-[12px] relative z-10">
          

          <div>
            <h3 className="text-gray-400 mb-3 font-medium">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">About</a></li>
              <li><a href="#" className="hover:text-gray-300">Terms</a></li>
              <li><a href="#" className="hover:text-gray-300">Privacy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-400 mb-3 font-medium">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300">Support</a></li>
              <li><a href="#" className="hover:text-gray-300">Media Kit</a></li>
              <li><a href="#" className="hover:text-gray-300">Newsletter</a></li>
            </ul>
          </div>
        </div>
        </div>

        {/* Bottom Text */}
        <div className="text-gray-500 text-[11px] mt-10 relative z-10">
          © {new Date().getFullYear()} evently & Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
