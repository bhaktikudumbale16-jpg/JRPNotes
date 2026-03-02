import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import collegeImage from './college.png';

// 3D WHATSAPP ICON
const AnimatedWhatsAppIcon = ({ phoneNumber = '919876543210' }) => {
  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="relative w-[55px] h-[55px] flex items-center justify-center cursor-pointer"   
    >
      {/* WAVES  */}
      <span className="wa-wave"></span>
      <span className="wa-wave delay-400"></span>

      <div
        className="relative flex items-center justify-center shadow-md bg-white"  
        style={{
          width: "45px",
          height: "45px",
          borderRadius: "50%",
          border: "3px solid #22c55e", 
        }}
      >
        <img
          src="https://img.icons8.com/3d-fluency/512/whatsapp.png"
          alt="WhatsApp"
          className='w-8 h-8'  
        />
      </div>

      <style>{`
        @keyframes wa-pulse {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.4); opacity: 0; }  
        }
        .wa-wave {
          position: absolute;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.25);   
          animation: wa-pulse 2.2s infinite ease-out;
        }
        .wa-wave.delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Notes', href: '#notes' },
    { name: 'Papers', href: '#papers' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-4 border-maroon-800">
      <div className="container mx-auto px-4 py-2"> 
        <div className="flex items-center justify-between">

          {/* LOGO + TEXT */}
          <div className="flex items-center space-x-3 group animate-fade-in">

            {/* LOGO  */}
            <div className="transform group-hover:scale-110 transition-transform duration-500 ease-out animate-bounce-logo">
              <div className="relative">
                <img
                  src={collegeImage}
                  alt='college logo'
                  height="80"   
                  width="55"   
                />
              </div>
            </div>

            {/* TEXT */}
           <div className="animate-slide-right leading-tight space-y-0.5">
 

 <p className="text-[11px] sm:text-sm text-black font-semibold">
 Jeeven Rekha Pratisthan's – ISO 9001:2008 Certified   </p>

  <p className="text-xl md:text-2xl lg:text-3xl font-extrabold text-orange-500">
    Mahila BCA Mahavidyalaya  
     </p>

    <h1 className="text-[11px] sm:text-xs text-black font-medium"> 
    NAAC Accredited with 'B' Grade
  </h1>
</div>

          </div>

          {/* DESKTOP NAVIGATION LINKS */}
          <div className="hidden lg:flex items-center space-x-10 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-orange-500 font-semibold hover:text-orange-600 transition-all duration-300
                           relative group pb-1"   
              >
                {link.name}

                
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300 ease-out"></span>
              </a>
            ))}
            <AnimatedWhatsAppIcon />
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-orange-500 hover:bg-orange-100 p-2 rounded-lg transition-all duration-300 transform hover:scale-110"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden mt-2 pb-3 animate-slide-down"> 
            <div className="rounded-xl shadow-xl p-4 border-2 border-red-200 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-orange-500 font-semibold hover:text-orange-600 hover:bg-orange-50 px-3 py-2 rounded-lg transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-red-200 flex justify-center"> 
                <AnimatedWhatsAppIcon />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-15px); } /* CHANGE */
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-right {
          from { opacity: 0; transform: translateX(-20px); } /* CHANGE */
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-12px); } /* CHANGE */
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-logo {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); } /* CHANGE: softer bounce */
        }
        .animate-fade-in { animation: fade-in 0.7s ease-out; }
        .animate-slide-right { animation: slide-right 0.7s ease-out; }
        .animate-slide-down { animation: slide-down 0.35s ease-out; }
        .animate-bounce-logo { animation: bounce-logo 2.2s ease-in-out infinite; }
        .border-maroon-800 { border-color: #ed4710ff; }
      `}</style>
    </nav>
  );
};

export default Navbar;