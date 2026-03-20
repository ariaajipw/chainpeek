"use client";

import { useState, useEffect } from "react";
import { useWalletData } from "@/hooks/useWalletData";

interface DashboardProps {
  address: string;
}

const shortAddr = (addr: string) =>
  addr.slice(0, 6) + "..." + addr.slice(-4);

const formatDate = (timestamp: string) => {
  return new Date(parseInt(timestamp) * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function Dashboard({ address }: DashboardProps) {
  const { walletData, transactions, isLoading, error, fetchWalletData } =
    useWalletData();
  const [searchAddress, setSearchAddress] = useState(address);
  const [activeAddress, setActiveAddress] = useState(address);

  useEffect(() => {
    fetchWalletData(address);
    setSearchAddress(address);
    setActiveAddress(address);
  }, [address, fetchWalletData]);

  const handleSearch = () => {
    if (!searchAddress.trim()) return;
    setActiveAddress(searchAddress);
    fetchWalletData(searchAddress);
  };

  const isIncoming = (txTo: string) =>
    txTo.toLowerCase() === activeAddress.toLowerCase();

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-10 flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">ETH Balance</p>
          {isLoading ? (
            <div className="h-10 w-32 bg-zinc-800 rounded-lg animate-pulse" />
          ) : (
            <>
              <p className="text-4xl font-black text-orange-400">
                {walletData?.balanceEth ?? "—"}
                <span className="text-lg ml-1 text-orange-500">ETH</span>
              </p>
              <p className="text-zinc-500 text-sm mt-2 font-mono">
                approx ${walletData?.balanceUsd ?? "—"} USD
              </p>
            </>
          )}
        </div>

        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">Transactions</p>
          {isLoading ? (
            <div className="h-10 w-20 bg-zinc-800 rounded-lg animate-pulse" />
          ) : (
            <>
              <p className="text-4xl font-black text-green-400">{transactions.length}</p>
              <p className="text-zinc-500 text-sm mt-2 font-mono">Latest fetched</p>
            </>
          )}
        </div>

        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">Wallet Address</p>
          <p className="text-sm font-mono text-white break-all leading-relaxed">{activeAddress}</p>
          <p className="text-zinc-500 text-sm mt-2 font-mono">Ethereum Mainnet</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl px-5 py-4">
          <p className="text-red-400 font-mono text-sm">Warning: {error}</p>
        </div>
      )}

      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4">
        <input
          type="text"
          value={searchAddress}
          onChange={(e) => setSearchAddress(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Peek any wallet... paste 0x address here"
          className="flex-1 bg-transparent text-white font-mono text-sm placeholder-zinc-600 outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-400 hover:to-orange-300 disabled:opacity-50 text-black font-black text-sm px-5 py-2 rounded-xl transition-all"
        >
          {isLoading ? "..." : "PEEK"}
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <h2 className="text-base font-black tracking-tight">Transaction History</h2>
          <span className="font-mono text-xs text-zinc-500 bg-zinc-800 px-3 py-1 rounded-full">
            {isLoading ? "Loading..." : transactions.length + " txns"}
          </span>
        </div>

        {isLoading && (
          <div className="flex flex-col gap-3 p-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 bg-zinc-800 rounded-lg animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && transactions.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  {["Tx Hash", "From", "To", "Amount", "Date", "Type"].map((h) => (
                    <th key={h} className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.hash} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <span
                        className="font-mono text-sm text-orange-400 cursor-pointer hover:text-orange-300"
                        onClick={() => window.open("https://etherscan.io/tx/" + tx.hash, "_blank")}
                      >
                        {shortAddr(tx.hash)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-zinc-400">{shortAddr(tx.from)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-zinc-400">{tx.to ? shortAddr(tx.to) : "Contract"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-white font-bold">{tx.value} ETH</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-zinc-500">{formatDate(tx.timeStamp)}</span>
                    </td>
                    <td className="px-6 py-4">
                      {tx.isError === "1" ? (
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">FAILED</span>
                      ) : isIncoming(tx.to) ? (
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-green-500/10 text-green-400 border border-green-500/20">IN</span>
                      ) : (
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20">OUT</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && transactions.length === 0 && !error && (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <p className="text-zinc-500 font-mono text-sm">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
}