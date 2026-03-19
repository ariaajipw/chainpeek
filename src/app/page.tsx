"use client";

import ConnectButton from "@/components/ConnectButton";
import Dashboard from "@/components/Dashboard";
import { useWallet } from "@/context/WalletContext";

export default function Home() {
  const { wallet } = useWallet();

  console.log("wallet state:", wallet);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Gradient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500 rounded-full blur-[120px] opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600 rounded-full blur-[160px] opacity-10" />
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="border-b border-zinc-800/60 backdrop-blur-sm bg-zinc-950/80 sticky top-0 px-6 md:px-12 lg:px-20 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-black text-xl tracking-tight">
              Chain<span className="text-orange-400">Peek</span>
            </span>
          </div>
          <ConnectButton />
        </nav>

        {/* Kalau belum connect — tampilkan Hero */}
        {!wallet.isConnected && (
          <section className="flex flex-col items-center justify-center min-h-[88vh] px-6 md:px-12 text-center gap-8">
            <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/25 rounded-full px-5 py-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-orange-400 text-sm font-mono font-bold tracking-wider uppercase">
                Live on Ethereum
              </span>
            </div>
            <div className="flex flex-col gap-4 max-w-4xl">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
                <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                  Peek Into
                </span>
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-green-400 bg-clip-text text-transparent">
                  Any Wallet
                </span>
              </h1>
              <p className="text-zinc-400 text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto leading-relaxed font-light">
                Connect your wallet or enter any Ethereum address to instantly
                view{" "}
                <span className="text-orange-400 font-medium">ETH balance</span>{" "}
                and{" "}
                <span className="text-green-400 font-medium">
                  transaction history
                </span>{" "}
                in real-time.
              </p>
            </div>
            <ConnectButton />
            <div className="grid grid-cols-3 gap-6 md:gap-12 mt-4 pt-8 border-t border-zinc-800/60 w-full max-w-2xl">
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl md:text-4xl font-black text-orange-400">100%</span>
                <span className="text-zinc-500 text-xs md:text-sm font-mono uppercase tracking-wider">On-Chain</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl md:text-4xl font-black text-green-400">Free</span>
                <span className="text-zinc-500 text-xs md:text-sm font-mono uppercase tracking-wider">No Sign Up</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl md:text-4xl font-black text-white">Live</span>
                <span className="text-zinc-500 text-xs md:text-sm font-mono uppercase tracking-wider">Real-Time</span>
              </div>
            </div>
          </section>
        )}

        {/* Kalau sudah connect — tampilkan Dashboard */}
        {wallet.isConnected && wallet.address && (
          <Dashboard address={wallet.address} />
        )}
      </div>
    </main>
  );
}