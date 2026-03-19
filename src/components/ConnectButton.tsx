"use client";

import { useWallet } from "@/context/WalletContext";

export default function ConnectButton() {
  const { wallet, connect, disconnect } = useWallet();

  // Format address jadi pendek: 0x1234...5678
  const shortAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  if (wallet.isConnected && wallet.address) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-green-950 border border-green-700 rounded-lg px-4 py-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 font-mono text-sm">
            {shortAddress(wallet.address)}
          </span>
        </div>
        <button
          onClick={disconnect}
          className="bg-transparent border border-zinc-700 text-zinc-400 hover:border-red-500 hover:text-red-400 font-mono text-sm px-4 py-2 rounded-lg transition-all"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={connect}
        disabled={wallet.isLoading}
        className="bg-green-400 hover:bg-green-300 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold text-sm px-6 py-3 rounded-lg transition-all"
      >
        {wallet.isLoading ? "Connecting..." : "Connect Wallet"}
      </button>
      {wallet.error && (
        <p className="text-red-400 font-mono text-xs">{wallet.error}</p>
      )}
    </div>
  );
}