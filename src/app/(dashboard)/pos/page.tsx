"use client";
import React, { useState, useEffect } from "react";
import { get, set } from "idb-keyval";

export default function POS() {
  const [cart, setCart] = useState<any[]>([]);
  const [barcode, setBarcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [syncQueueCount, setSyncQueueCount] = useState(0);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    
    const checkQueue = async () => {
      const queue = await get('pos-sync-queue') || [];
      setSyncQueueCount(queue.length);
    };
    checkQueue();

    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineTransactions();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncOfflineTransactions = async () => {
    const queue = await get('pos-sync-queue') || [];
    if (queue.length === 0) return;
    
    const remainingQueue = [];
    for (const txn of queue) {
      try {
        const res = await fetch("/api/pos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(txn),
        });
        if (!res.ok) throw new Error("Sync failed");
      } catch (err) {
        remainingQueue.push(txn);
      }
    }
    await set('pos-sync-queue', remainingQueue);
    setSyncQueueCount(remainingQueue.length);
    if (queue.length > 0 && remainingQueue.length === 0) {
      alert("All offline transactions synced successfully!");
    }
  };

  // Simulated product fetch by barcode (In real app, this calls an API)
  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcode.trim()) return;

    // Simulate fast <300ms resolution
    const newItem = {
      id: Math.random().toString(),
      productId: "prod_" + barcode,
      name: "Scanned Item " + barcode,
      quantity: 1,
      unitPrice: 15.99,
    };

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === newItem.productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === newItem.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, newItem];
    });
    setBarcode("");
  };

  const total = cart.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);

    const txnPayload = {
      branchId: "branch_default",
      paymentMethod: "CARD",
      items: cart,
    };

    if (!isOnline) {
      const queue = await get('pos-sync-queue') || [];
      queue.push(txnPayload);
      await set('pos-sync-queue', queue);
      setSyncQueueCount(queue.length);
      alert("Offline: Transaction saved to queue and will sync later!");
      setCart([]);
      setLoading(false);
      return;
    }

    try {
      // In a real app, this branchId would come from user context
      const res = await fetch("/api/pos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(txnPayload),
      });
      if (res.ok) {
        alert("Transaction successful!");
        setCart([]);
      } else {
        const error = await res.json();
        alert("Transaction failed: " + error.error);
      }
    } catch (err) {
      alert("Error processing transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-surface flex-col md:flex-row">
      {/* Left Panel - Cart */}
      <div className="flex-1 flex flex-col border-r border-outline-variant bg-surface-container-lowest">
        <header className="p-4 border-b border-outline-variant bg-surface flex justify-between items-center">
          <h1 className="font-headline-md text-headline-md font-bold text-primary">
            Point of Sale
          </h1>
          <div className="flex items-center gap-4">
            {!isOnline && (
              <span className="flex items-center gap-1 text-warning text-[12px] font-bold">
                <span className="material-symbols-outlined text-[16px]">wifi_off</span>
                Offline
              </span>
            )}
            {syncQueueCount > 0 && (
              <span className="flex items-center gap-1 text-primary text-[12px] font-bold">
                <span className="material-symbols-outlined text-[16px]">sync</span>
                {syncQueueCount} Queued
              </span>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-on-surface-variant opacity-50">
              <span className="material-symbols-outlined text-[64px] mb-4">
                shopping_cart
              </span>
              <p className="font-body-lg">Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3 bg-surface rounded-lg border border-outline-variant"
                >
                  <div>
                    <h3 className="font-body-lg font-semibold">{item.name}</h3>
                    <p className="font-label-md text-on-surface-variant">
                      ${item.unitPrice.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                  <div className="font-title-md font-bold text-primary">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer className="p-4 bg-surface-container border-t border-outline-variant">
          <div className="flex justify-between items-center mb-4">
            <span className="font-title-md text-on-surface">Total</span>
            <span className="font-display-lg text-primary">
              ${total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
            className="w-full py-4 bg-primary text-on-primary rounded-xl font-title-md shadow-md active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
          >
            {loading ? "Processing..." : "Complete Sale"}
          </button>
        </footer>
      </div>

      {/* Right Panel - Scanner & Quick Add */}
      <div className="w-full md:w-96 bg-surface p-4 flex flex-col gap-4">
        <form
          onSubmit={handleScan}
          className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant"
        >
          <label className="font-label-md text-on-surface-variant block mb-2">
            Barcode Scanner
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              autoFocus
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              placeholder="Scan or enter SKU..."
              className="flex-1 bg-surface border border-outline-variant rounded-lg px-4 py-2 font-data-mono text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg font-label-md"
            >
              Add
            </button>
          </div>
        </form>

        <div className="flex-1 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant">
          <h2 className="font-title-md mb-4 text-on-surface">Quick Add</h2>
          <div className="grid grid-cols-2 gap-2">
            {["Coffee 1kg", "Grinder", "Filters", "Syrup"].map((name, i) => (
              <button
                key={i}
                onClick={() => {
                  setBarcode(`QA-${i}`);
                  setTimeout(() => document.querySelector("form")?.requestSubmit(), 10);
                }}
                className="h-24 bg-surface rounded-lg border border-outline-variant flex flex-col items-center justify-center gap-2 active:bg-surface-container active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-primary">
                  add_shopping_cart
                </span>
                <span className="font-label-md text-center">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
