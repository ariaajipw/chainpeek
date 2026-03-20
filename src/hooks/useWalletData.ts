import { useState, useCallback } from "react";

interface WalletData {
  address: string;
  balanceEth: string;
  balanceUsd: string;
  ethPrice: number;
}

interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timeStamp: string;
  isError: string;
  gasUsed: string;
}

interface WalletDataState {
  walletData: WalletData | null;
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

export function useWalletData() {
  const [state, setState] = useState<WalletDataState>({
    walletData: null,
    transactions: [],
    isLoading: false,
    error: null,
  });

  const fetchWalletData = useCallback(async (address: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Fetch saldo dan transaksi secara bersamaan
      const [walletRes, txRes] = await Promise.all([
        fetch(`/api/wallet?address=${address}`),
        fetch(`/api/transactions?address=${address}`),
      ]);

      const walletData = await walletRes.json();
      const txData = await txRes.json();

      if (walletData.error) throw new Error(walletData.error);
      if (txData.error) throw new Error(txData.error);

      setState({
        walletData,
        transactions: txData.transactions || [],
        isLoading: false,
        error: null,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch data";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
    }
  }, []);

  const clearData = useCallback(() => {
    setState({
      walletData: null,
      transactions: [],
      isLoading: false,
      error: null,
    });
  }, []);

  return { ...state, fetchWalletData, clearData };
}