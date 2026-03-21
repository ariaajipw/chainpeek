import { NextRequest, NextResponse } from "next/server";
import { ethers } from "ethers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get("address");

  if (!address) {
    return NextResponse.json(
      { error: "Wallet address is required" },
      { status: 400 }
    );
  }

  if (!ethers.isAddress(address)) {
    return NextResponse.json(
      { error: "Invalid Ethereum address" },
      { status: 400 }
    );
  }

  try {
    const provider = new ethers.JsonRpcProvider(process.env.ALCHEMY_RPC_URL);

    const balanceWei = await provider.getBalance(address);
    const balanceEth = ethers.formatEther(balanceWei);

    const priceRes = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd",
      { next: { revalidate: 60 } }
    );
    const priceData = await priceRes.json();
    const ethPrice = priceData.ethereum.usd;

    const balanceUsd = (parseFloat(balanceEth) * ethPrice).toFixed(2);

    return NextResponse.json({
      address,
      balanceEth: parseFloat(balanceEth).toFixed(6),
      balanceUsd,
      ethPrice,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch wallet data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}