"use client";

interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timeStamp: string;
  isError: string;
}

interface DashboardProps {
  address: string;
}

// Helper: perpendek address
const shortAddr = (addr: string) =>
  `${addr.slice(0, 6)}...${addr.slice(-4)}`;

// Helper: format timestamp ke tanggal
const formatDate = (timestamp: string) => {
  return new Date(parseInt(timestamp) * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// DATA DUMMY — nanti diganti data asli dari API
const DUMMY_BALANCE = "1.2483";
const DUMMY_USD = "3,820.40";
const DUMMY_TX_COUNT = 142;
const DUMMY_TRANSACTIONS: Transaction[] = [
  {
    hash: "0xab12cd34ef56gh78ij90",
    from: "0x1234567890abcdef1234",
    to: "0x5dab13d0abcdef123456",
    value: "0.5",
    timeStamp: "1710000000",
    isError: "0",
  },
  {
    hash: "0xcd56ef78gh90ij12kl34",
    from: "0x5dab13d0abcdef123456",
    to: "0x9abcdef012345678abcd",
    value: "0.1",
    timeStamp: "1709900000",
    isError: "0",
  },
  {
    hash: "0xef90gh12ij34kl56mn78",
    from: "0x5dab13d0abcdef123456",
    to: "0x2345678901bcdef12345",
    value: "0.25",
    timeStamp: "1709800000",
    isError: "0",
  },
  {
    hash: "0xgh12ij34kl56mn78op90",
    from: "0xabcdef0123456789abcd",
    to: "0x5dab13d0abcdef123456",
    value: "1.0",
    timeStamp: "1709700000",
    isError: "0",
  },
  {
    hash: "0xij34kl56mn78op90qr12",
    from: "0x5dab13d0abcdef123456",
    to: "0x3456789012cdef123456",
    value: "0.05",
    timeStamp: "1709600000",
    isError: "1",
  },
];

export default function Dashboard({ address }: DashboardProps) {
  const isIncoming = (tx: Transaction) =>
    tx.to.toLowerCase() === address.toLowerCase();

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-10 flex flex-col gap-8">

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* ETH Balance */}
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">
            ETH Balance
          </p>
          <p className="text-4xl font-black text-orange-400">
            {DUMMY_BALANCE}
            <span className="text-lg ml-1 text-orange-500">ETH</span>
          </p>
          <p className="text-zinc-500 text-sm mt-2 font-mono">
            ≈ ${DUMMY_USD} USD
          </p>
        </div>

        {/* Total Transactions */}
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">
            Total Transactions
          </p>
          <p className="text-4xl font-black text-green-400">
            {DUMMY_TX_COUNT}
          </p>
          <p className="text-zinc-500 text-sm mt-2 font-mono">All time</p>
        </div>

        {/* Wallet Address */}
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-500 to-transparent" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-3">
            Wallet Address
          </p>
          <p className="text-sm font-mono text-white break-all leading-relaxed">
            {address}
          </p>
          <p className="text-zinc-500 text-sm mt-2 font-mono">
            Ethereum Mainnet
          </p>
        </div>
      </div>

      {/* ── SEARCH BAR ── */}
      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4">
        <svg
          className="w-5 h-5 text-zinc-500 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Peek any wallet... paste 0x address here"
          className="flex-1 bg-transparent text-white font-mono text-sm placeholder-zinc-600 outline-none"
        />
        <button className="bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-400 hover:to-orange-300 text-black font-black text-sm px-5 py-2 rounded-xl transition-all shadow-lg shadow-orange-500/20">
          PEEK
        </button>
      </div>

      {/* ── TRANSACTION TABLE ── */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        {/* Table Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <h2 className="text-base font-black tracking-tight">
            Transaction History
          </h2>
          <span className="font-mono text-xs text-zinc-500 bg-zinc-800 px-3 py-1 rounded-full">
            Latest {DUMMY_TRANSACTIONS.length} txns
          </span>
        </div>

        {/* Table — Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  Tx Hash
                </th>
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  From
                </th>
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  To
                </th>
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  Amount
                </th>
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  Date
                </th>
                <th className="text-left font-mono text-xs text-zinc-500 uppercase tracking-widest px-6 py-3">
                  Type
                </th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_TRANSACTIONS.map((tx) => (
                <tr
                  key={tx.hash}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-orange-400">
                      {shortAddr(tx.hash)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-zinc-400">
                      {shortAddr(tx.from)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-zinc-400">
                      {shortAddr(tx.to)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-white font-bold">
                      {tx.value} ETH
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-zinc-500">
                      {formatDate(tx.timeStamp)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {tx.isError === "1" ? (
                      <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">
                        FAILED
                      </span>
                    ) : isIncoming(tx) ? (
                      <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-green-500/10 text-green-400 border border-green-500/20">
                        IN
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20">
                        OUT
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table — Mobile */}
        <div className="md:hidden flex flex-col divide-y divide-zinc-800">
          {DUMMY_TRANSACTIONS.map((tx) => (
            <div key={tx.hash} className="px-5 py-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-orange-400">
                  {shortAddr(tx.hash)}
                </span>
                {tx.isError === "1" ? (
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">
                    FAILED
                  </span>
                ) : isIncoming(tx) ? (
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-green-500/10 text-green-400 border border-green-500/20">
                    IN
                  </span>
                ) : (
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    OUT
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500">
                  {shortAddr(tx.from)} → {shortAddr(tx.to)}
                </span>
                <span className="font-mono text-sm font-bold text-white">
                  {tx.value} ETH
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-600">
                {formatDate(tx.timeStamp)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}