import Link from 'next/link';
import Image from 'next/image';
import { 
  Box, 
  MapPin, 
  BrainCircuit, 
  MonitorSmartphone, 
  Map, 
  CheckCircle2, 
  TrendingUp, 
  ArrowRight,
  Truck,
  ShoppingCart,
  Package,
  Factory,
  Network,
  Globe,
  Share2
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="w-full h-20 flex justify-center items-center px-6 lg:px-12 fixed top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-teal-800 text-white p-2 rounded-lg">
              <Box className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-teal-800 tracking-tight">D-Inventory System</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <Link href="#platform" className="hover:text-teal-800 transition-colors">Platform</Link>
            <Link href="#solutions" className="hover:text-teal-800 transition-colors">Solutions</Link>
            <Link href="#pricing" className="hover:text-teal-800 transition-colors">Pricing</Link>
            <Link href="#resources" className="hover:text-teal-800 transition-colors">Resources</Link>
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <Link href="/auth/signin" className="text-teal-800 hover:text-teal-900 transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="px-5 py-2.5 bg-teal-800 text-white rounded-md hover:bg-teal-900 transition-colors shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with dot grid background */}
      <main className="relative pt-32 pb-20 px-6 lg:px-12 flex justify-center items-center overflow-hidden">
        {/* Dot pattern background */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)', backgroundSize: '40px 40px' }} 
        />
        
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="flex flex-col items-start gap-6 max-w-2xl">
            <div className="px-3 py-1 rounded-full bg-teal-100/50 text-teal-800 text-xs font-bold tracking-wide uppercase border border-teal-200">
              NEW: AI Forecasting V2.0
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
              D-Inventory management system for <span className="text-teal-800">Modern Enterprise</span>
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              From real-time tracking to AI-driven demand forecasting, master your supply chain with the most precise inventory management suite.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Link href="/auth/signup" className="flex items-center gap-2 px-6 py-3.5 bg-teal-800 text-white rounded-md font-semibold hover:bg-teal-900 transition-all shadow-md hover:shadow-lg">
                Start Free Trial <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-6 py-3.5 bg-white text-slate-800 border border-slate-200 rounded-md font-semibold hover:bg-slate-50 transition-all shadow-sm">
                Book a Demo
              </button>
            </div>

            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-100">
              <div className="flex -space-x-2">
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://ui-avatars.com/api/?name=Alice&background=0D8ABC&color=fff" alt="User" />
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://ui-avatars.com/api/?name=Bob&background=333333&color=fff" alt="User" />
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://ui-avatars.com/api/?name=Carol&background=E5E7EB&color=333" alt="User" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-600">Trusted by 2,500+ teams</span>
                <div className="flex gap-1 text-amber-400">
                  {'★★★★★'.split('').map((star, i) => <span key={i} className="text-sm">{star}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Image / Graphic */}
          <div className="relative w-full aspect-[4/3] lg:aspect-[16/10] rounded-2xl shadow-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <Image 
              src="/hero-warehouse.jpg"
              alt="Modern Warehouse"
              fill
              className="object-cover"
              priority
            />
            {/* Live Synced Badge */}
            <div className="absolute top-4 right-4 bg-teal-800/95 backdrop-blur text-white px-4 py-2 rounded shadow-lg flex items-center gap-2 text-sm font-bold tracking-wide">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
              </span>
              LIVE: SYNCED
            </div>
            
            {/* Stats Overlay Card */}
            <div className="absolute bottom-6 left-6 right-12 lg:right-32 bg-white/95 backdrop-blur p-5 rounded-xl shadow-xl border border-white/20">
              <div className="flex justify-between items-end mb-3">
                <span className="text-sm font-bold text-slate-800">Current Stock</span>
                <span className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> +12.4%
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-4">
                <div className="bg-teal-700 h-full rounded-full" style={{ width: '70%' }}></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-12 bg-slate-50 rounded-lg border border-slate-100"></div>
                <div className="h-12 bg-slate-50 rounded-lg border border-slate-100"></div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Trusted Logos Section */}
      <section className="border-y border-slate-100 bg-slate-50/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-8">Empowering Global Supply Chains</p>
          <div className="flex flex-wrap justify-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Truck className="w-6 h-6"/> LOGISTIX</div>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><ShoppingCart className="w-6 h-6"/> CARTEL</div>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Package className="w-6 h-6"/> SWIFTPACK</div>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Factory className="w-6 h-6"/> INDU-CORP</div>
            <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Network className="w-6 h-6"/> NEXUS</div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="platform" className="py-24 px-6 lg:px-12 bg-white flex justify-center">
        <div className="max-w-7xl w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Precision Engineering for Every Node</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Advanced tools designed to solve the complexities of modern inventory management, from the warehouse floor to the customer's door.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Feature 1: Real-Time Tracking */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-teal-800" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Real-Time Tracking</h3>
              <p className="text-slate-600 leading-relaxed mb-8 flex-1">
                Total visibility across all branch locations and bins. Know exactly where your assets are, every second of the day.
              </p>
              
              {/* Decorative UI element */}
              <div className="bg-slate-100 rounded-xl p-4 mt-auto border border-slate-200">
                <div className="flex justify-between items-center mb-4 text-xs font-bold text-teal-800">
                  <span>SCANNING_FACILITY_A7</span>
                  <Network className="w-4 h-4 animate-pulse" />
                </div>
                <div className="bg-white px-4 py-3 rounded border border-slate-200 flex justify-between items-center mb-2 shadow-sm">
                  <span className="text-sm font-semibold text-slate-700">SKU: 99402-B</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">LOCATED</span>
                </div>
                <div className="bg-white px-4 py-3 rounded border border-slate-200 flex justify-between items-center shadow-sm">
                  <span className="text-sm font-semibold text-slate-700">SKU: 11205-C</span>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">IN TRANSIT</span>
                </div>
              </div>
            </div>

            {/* Feature 2: AI Forecasting (Dark Theme) */}
            <div className="bg-teal-900 border border-teal-800 rounded-3xl p-8 shadow-xl text-white group flex flex-col relative overflow-hidden">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur">
                <BrainCircuit className="w-6 h-6 text-teal-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Forecasting</h3>
              <p className="text-teal-100/80 leading-relaxed mb-12 flex-1 relative z-10">
                Predictive demand planning to eliminate stockouts and reduce overstock waste using proprietary ML models.
              </p>
              
              {/* Decorative Chart element */}
              <div className="flex items-end gap-2 h-32 mt-auto relative z-10 opacity-80">
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-1/4 rounded-t-sm"></div>
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-2/4 rounded-t-sm"></div>
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-1/3 rounded-t-sm"></div>
                <div className="w-full bg-teal-500 h-full rounded-t-sm shadow-[0_0_15px_rgba(20,184,166,0.5)]"></div>
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-1/6 rounded-t-sm"></div>
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-2/5 rounded-t-sm"></div>
                <div className="w-full bg-teal-700/50 hover:bg-teal-600 transition-colors h-1/2 rounded-t-sm"></div>
              </div>
            </div>

            {/* Feature 3: Omnichannel POS */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
                <MonitorSmartphone className="w-6 h-6 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Omnichannel POS</h3>
              <p className="text-slate-600 leading-relaxed mb-12 flex-1">
                Seamless sales integration with live inventory sync across online and offline channels.
              </p>
              
              <div className="mt-auto flex items-center justify-center py-6 border-t border-dashed border-slate-300">
                <div className="flex items-center gap-8 text-teal-800">
                   <ShoppingCart className="w-8 h-8 opacity-50" />
                   <TrendingUp className="w-6 h-6" />
                   <MonitorSmartphone className="w-8 h-8" />
                </div>
              </div>
            </div>

            {/* Feature 4: Warehouse Optimization */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6">
                <Map className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Warehouse Optimization</h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                Smart bin mapping and optimized picking routes to maximize warehouse labor efficiency.
              </p>
              
              <div className="space-y-4 mt-auto">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span className="font-semibold text-slate-700 text-sm">Dynamic Bin Slotting</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span className="font-semibold text-slate-700 text-sm">Picking Path Algorithms</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 px-6 lg:px-12 bg-slate-100 flex justify-center relative overflow-hidden">
        <div className="absolute right-10 top-10 text-[200px] text-slate-200 leading-none select-none font-serif opacity-50">”</div>
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <img className="w-16 h-16 rounded-xl object-cover border-4 border-white shadow-md mb-8" src="https://ui-avatars.com/api/?name=Sarah+Chen&background=115e59&color=fff" alt="Sarah Chen" />
          <p className="text-xl md:text-2xl italic text-slate-800 font-medium leading-relaxed mb-8">
            "D-Inventory transformed our fulfillment efficiency by 40% in just three months. The level of precision in their AI forecasting was the game-changer we needed for global expansion."
          </p>
          <div>
            <h4 className="text-teal-800 font-bold text-lg">Sarah Chen</h4>
            <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mt-1">OPS DIRECTOR AT GLOBAL LOGISTICS</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-white flex justify-center">
        <div className="max-w-6xl w-full bg-teal-900 rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Subtle grid background pattern inside the green box */}
          <div 
            className="absolute inset-0 opacity-[0.05] pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} 
          />
          
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Ready to scale your operations?</h2>
            <p className="text-teal-100/90 text-lg max-w-2xl mb-12">
              Join 2,500+ global brands managing over $4B in inventory with D-Inventory Suite.
            </p>
            <div className="flex flex-wrap items-center gap-4 justify-center">
              <Link href="/auth/signup" className="px-8 py-4 bg-teal-300 text-teal-950 font-bold rounded-md hover:bg-teal-400 transition-colors shadow-lg">
                Get Started Now
              </Link>
              <button className="px-8 py-4 bg-transparent border border-teal-600 text-white font-bold rounded-md hover:bg-teal-800/50 transition-colors">
                Talk to an Expert
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-16 px-6 lg:px-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-teal-800 text-white p-2 rounded-lg">
                <Box className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-teal-800 tracking-tight">D-Inventory</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              The definitive suite for high-performance inventory management and point-of-sale logistics.
            </p>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full bg-slate-200/50 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors">
                <Globe className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-slate-200/50 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24 text-sm">
            <div className="flex flex-col gap-5">
              <h4 className="font-semibold text-slate-800 mb-2">Platform</h4>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Real-Time Sync</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">AI Forecasting</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Warehouse OS</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Mobile Scanning</Link>
            </div>
            <div className="flex flex-col gap-5">
              <h4 className="font-semibold text-slate-800 mb-2">Company</h4>
              <Link href="#" className="text-slate-600 hover:text-teal-800">About Us</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Careers</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Customers</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Sustainability</Link>
            </div>
            <div className="flex flex-col gap-5">
              <h4 className="font-semibold text-slate-800 mb-2">Support</h4>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Help Center</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">API Docs</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">Community</Link>
              <Link href="#" className="text-slate-600 hover:text-teal-800">System Status</Link>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-200 text-xs font-semibold text-slate-500">
          © {new Date().getFullYear()} D-Inventory Suite. All rights reserved. Precision in every unit.
        </div>
      </footer>
    </div>
  );
}
