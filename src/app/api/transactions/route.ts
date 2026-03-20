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

  const apiKey = process.env.ETHERSCAN_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Etherscan API key not configured" },
      { status: 500 }
    );
  }

  try {
    const url = `https://api.etherscan.io/v2/api?chainid=1&module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=20&sort=desc&apikey=${apiKey}`;
    
    const res = await fetch(url, { next: { revalidate: 30 } });
    const data = await res.json();

    if (data.status === "0" && data.message !== "No transactions found") {
      return NextResponse.json(
        { error: data.message || "Etherscan API error" },
        { status: 400 }
      );
    }

    const transactions = (data.result || []).map(
      (tx: Record<string, string>) => ({
        hash: tx.hash,
        from: tx.from,
        to: tx.to,
        value: parseFloat(ethers.formatEther(tx.value)).toFixed(6),
        timeStamp: tx.timeStamp,
        isError: tx.isError,
        gasUsed: tx.gasUsed,
      })
    );

    return NextResponse.json({
      address,
      count: transactions.length,
      transactions,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch transactions";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}