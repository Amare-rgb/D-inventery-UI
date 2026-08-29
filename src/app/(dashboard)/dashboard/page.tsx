"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RevenueChart } from "@/components/RevenueChart";
import { TopProductsChart } from "@/components/TopProductsChart";

export default function Dashboard() {
  const [stockUpdates, setStockUpdates] = useState(0);
  const [predictiveStats, setPredictiveStats] = useState({ criticalCount: 0, lowCount: 0 });

  const fetchDashboardStats = async () => {
    try {
      const res = await fetch('/api/dashboard');
      if (res.ok) {
        const data = await res.json();
        setPredictiveStats({ criticalCount: data.criticalCount, lowCount: data.lowCount });
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
    const eventSource = new EventSource('/api/stream');
    
    eventSource.addEventListener('stock_update', (e) => {
      console.log('Stock updated:', e.data);
      setStockUpdates(prev => prev + 1);
      fetchDashboardStats();
    });

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <>
      <header className="w-full top-0 sticky z-40 bg-surface border-b border-outline-variant flex justify-between items-center px-gutter h-16">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-on-surface cursor-pointer active:opacity-80">
            menu
          </span>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">
            Inventory {stockUpdates > 0 && <span className="text-sm font-normal text-success ml-2 bg-success/10 px-2 py-1 rounded-full animate-pulse">Live Update!</span>}
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant cursor-pointer active:opacity-80">
          <img
            className="w-full h-full object-cover"
            alt="A professional headshot of a corporate warehouse manager"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkdVcfFHsYRbfNyaZoJ3Dh92YJYWBPkhJdtE3VUbKCxePqgbdGtSkoiXAm7jADMxmD3DtiNg-gnwIY4oK4ylTfj05SIk6p9ZlXlDHpOob4ma16goxK_hZLK90rUnevR-kTvTrdQ0X3Omb2gty6V-B_hwxp1QlytzzXLqFQkLeV8AMUcwtsQPTwfBiK9rkF9oGaSS89nRpKJoOKPQOqvl2v34rSMW8MBS1ZK0BFgNF8T2YsAIx-7pZ5kw"
          />
        </div>
      </header>
      <main className="max-w-md mx-auto px-margin-mobile pt-stack-default space-y-6 pb-24">
        {/* Quick Actions */}
        <section className="grid grid-cols-3 gap-2">
          <button className="flex flex-col items-center justify-center p-3 bg-primary-container text-on-primary-container rounded-lg transition-all active:scale-95 shadow-sm">
            <span className="material-symbols-outlined mb-1">tune</span>
            <span className="font-label-md text-[10px] text-center">
              Adjustment
            </span>
          </button>
          <button className="flex flex-col items-center justify-center p-3 bg-secondary-container text-on-secondary-container rounded-lg transition-all active:scale-95 shadow-sm">
            <span className="material-symbols-outlined mb-1">move_item</span>
            <span className="font-label-md text-[10px] text-center">
              Transfer
            </span>
          </button>
          <button className="flex flex-col items-center justify-center p-3 bg-primary text-on-primary rounded-lg transition-all active:scale-95 shadow-sm">
            <span className="material-symbols-outlined mb-1">
              barcode_scanner
            </span>
            <span className="font-label-md text-[10px] text-center">Scan</span>
          </button>
        </section>
        {/* KPI Bento Grid */}
        <section className="grid grid-cols-2 gap-3">
          {/* Total SKU */}
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex flex-col justify-between">
            <span className="text-on-surface-variant font-label-md">
              Total SKU Count
            </span>
            <div className="mt-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                1,248
              </span>
              <p className="text-[10px] text-success flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">
                  trending_up
                </span>{" "}
                +12% this month
              </p>
            </div>
          </div>
          {/* Inventory Value */}
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant flex flex-col justify-between">
            <span className="text-on-surface-variant font-label-md">
              Inventory Value
            </span>
            <div className="mt-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                $45,820
              </span>
              <p className="text-[10px] text-on-surface-variant">
                4 active locations
              </p>
            </div>
          </div>
          {/* Low Stock (Predictive) */}
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant border-l-4 border-l-warning">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant font-label-md">
                Low Stock (&le; 7 days)
              </span>
              <span className="material-symbols-outlined text-warning">
                warning
              </span>
            </div>
            <span className="block mt-2 font-headline-md text-headline-md text-on-surface">
              {predictiveStats.lowCount}
            </span>
            <span className="text-[10px] text-warning font-semibold">
              Reorder soon
            </span>
          </div>
          {/* Critical Stock (Predictive) */}
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant border-l-4 border-l-error">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant font-label-md">
                Critical (&le; 3 days)
              </span>
              <span className="material-symbols-outlined text-error">
                error
              </span>
            </div>
            <span className="block mt-2 font-headline-md text-headline-md text-on-surface">
              {predictiveStats.criticalCount}
            </span>
            <span className="text-[10px] text-error font-semibold">
              Immediate action needed
            </span>
          </div>
        </section>
        {/* Warehouse Switcher */}
        <section>
          <h3 className="font-title-md text-title-md text-on-surface mb-3 px-1">
            Warehouse Filter
          </h3>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <button className="whitespace-nowrap px-4 py-2 bg-primary text-on-primary rounded-full font-label-md shadow-md transition-colors">
              Main Warehouse
            </button>
            <button className="whitespace-nowrap px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-full font-label-md hover:bg-outline-variant transition-colors">
              Downtown Branch
            </button>
            <button className="whitespace-nowrap px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-full font-label-md hover:bg-outline-variant transition-colors">
              Storage Unit A
            </button>
          </div>
        </section>
        
        {/* Charts Section */}
        <section className="grid grid-cols-1 gap-4">
          <RevenueChart />
          <TopProductsChart />
        </section>
        
        {/* High-Value Stock List */}
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-title-md text-title-md text-on-surface">
              High-Value Items
            </h3>
            <button className="text-primary font-label-md flex items-center">
              View All{" "}
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
            </button>
          </div>
          <div className="space-y-2">
            {/* Item 1 */}
            <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant flex items-center gap-3 transition-colors active:bg-surface-container">
              <div className="w-12 h-12 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="High-quality organic Arabica coffee beans"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8cd6mROesoD8FeFfobO42cMYtDE2yYHuDqZt-Y5HFJnyYwC0KL9V82e19YuulW08JoenakZLkFKoZPwYW3e_ia6zW3qsEhjwtgwR_SFSiBcfiRcy58RExrVDzGlRqIWlkQz_d1Cu-MwsgnjlW3ZAGPBXj67q-4mbauOZIW2gESxBopK480FlnhMsIlAqupCyXAp-AflIw3wwDTh-h4Dl26wSl5T6lKw9y9ZFiovKcBDAEbuM-BPPF1g"
                />
              </div>
              <div className="flex-grow">
                <h4 className="font-body-lg font-semibold text-on-surface leading-tight">
                  Organic Arabica Beans 1kg
                </h4>
                <span className="font-data-mono text-[11px] text-on-surface-variant">
                  SKU-00124
                </span>
              </div>
              <div className="text-right">
                <p className="font-body-md font-bold text-on-surface">
                  42 units
                </p>
                <span className="inline-block px-2 py-0.5 bg-success/10 text-success rounded-full text-[10px] font-bold">
                  Optimal
                </span>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant flex items-center gap-3 transition-colors active:bg-surface-container">
              <div className="w-12 h-12 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Electric coffee grinder"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbLUw5Gn-OmDOy1jYffa8CCLjg6Jo1dM59aJId5LJAiTrLfoewUkIkBE063NKAqbDWTHqwWT5n2MZNq6Ci56q7b82GwlbUCGmTQ9LqiCoga2KlZwbgWI_iOZR3XNVdac0Bqp_CWGwBevPpsB2NY3w-eaEl18OixBAW6YsROV5j7cg2nMDmfnT3SGPqd5DzTPBWTkWD7Bfs03pAc7p8Z_rFYcIh1t4Dj6s8r7waEmJnRkzoUxEWiy__ow"
                />
              </div>
              <div className="flex-grow">
                <h4 className="font-body-lg font-semibold text-on-surface leading-tight">
                  Elite Grinder Pro v2
                </h4>
                <span className="font-data-mono text-[11px] text-on-surface-variant">
                  SKU-00892
                </span>
              </div>
              <div className="text-right">
                <p className="font-body-md font-bold text-on-surface">
                  15 units
                </p>
                <span className="inline-block px-2 py-0.5 bg-warning/10 text-warning rounded-full text-[10px] font-bold">
                  Low
                </span>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant flex items-center gap-3 transition-colors active:bg-surface-container">
              <div className="w-12 h-12 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Professional barista-grade porcelain cups"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBClnC9pqJVBVcEYTXbm6zq4YYTgCUIqg8PdXq_6BH4cmrv1EIaYkjn_z5u_BPdlswPYgUe5CYCTfFClwrseobO3OatWRpbBYPB5NeciRkA_LrUKos6tKPDYDUo0ksi5yKWFFzXxizLwJai3zOFOQsNlDcP22d_aoUgVAd9qxZS9-hiqkkj80M1ZFTqogpxQ29zoa6fCDYyQqmOwAPdg6WHmmNMwZa3aL2ZxZfB3Cp-7xh_5KjYwbZnTQ"
                />
              </div>
              <div className="flex-grow">
                <h4 className="font-body-lg font-semibold text-on-surface leading-tight">
                  Ceramic Cup Set (Gray)
                </h4>
                <span className="font-data-mono text-[11px] text-on-surface-variant">
                  SKU-01042
                </span>
              </div>
              <div className="text-right">
                <p className="font-body-md font-bold text-on-surface">
                  88 units
                </p>
                <span className="inline-block px-2 py-0.5 bg-success/10 text-success rounded-full text-[10px] font-bold">
                  Optimal
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* BottomNavBar Component */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 bg-surface-container border-t border-outline-variant shadow-sm md:hidden">
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform active:scale-95"
          href="#"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md">Dashboard</span>
        </a>
        <a
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-lg px-4 py-1 active:scale-95 transition-transform"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            inventory_2
          </span>
          <span className="font-label-md">Stock</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform active:scale-95"
          href="/pos"
        >
          <span className="material-symbols-outlined">point_of_sale</span>
          <span className="font-label-md">POS</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform active:scale-95"
          href="#"
        >
          <span className="material-symbols-outlined">assessment</span>
          <span className="font-label-md">Reports</span>
        </a>
      </nav>
    </>
  );
}
