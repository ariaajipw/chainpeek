import { useState, useEffect, useCallback } from "react";

interface WalletState {
  address: string | null;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
}

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    isConnected: false,
    isLoading: false,
    error: null,
  });

  // Cek apakah MetaMask terinstall
  const isMetaMaskInstalled = () => {
    return (
      typeof window !== "undefined" &&
      typeof window.ethereum !== "undefined"
    );
  };

  // Connect wallet
  const connect = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      setWallet((prev) => ({
        ...prev,
        error: "MetaMask tidak terinstall! Install dulu di metamask.io",
      }));
      return;
    }

    setWallet((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const accounts = result as string[];

      setWallet({
        address: accounts[0],
        isConnected: true,
        isLoading: false,
        error: null,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Gagal connect wallet";
      setWallet((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, []);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    setWallet({
      address: null,
      isConnected: false,
      isLoading: false,
      error: null,
    });
  }, []);

  // Auto detect kalau user ganti akun atau disconnect dari MetaMask
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        disconnect();
      } else {
        setWallet((prev) => ({ ...prev, address: accounts[0] }));
      }
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
    };
  }, [disconnect]);

  return { wallet, connect, disconnect };
}