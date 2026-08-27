"use client";

import { useState, useEffect } from "react";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCryptoData = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false"
      );

      if (!res.ok) {
        throw new Error(`Failed to fetch: ${res.statusText}`);
      }

      const data: Coin[] = await res.json();
      setCoins(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Fetch automatically on page load
  useEffect(() => {
    fetchCryptoData();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-zinc-100">Day 5: Live API Data</h1>
            <p className="text-xs text-zinc-500">Top 5 Cryptos by Market Cap</p>
          </div>
          <button
            onClick={fetchCryptoData}
            disabled={loading}
            className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-zinc-200 text-xs px-3 py-1.5 rounded-lg border border-zinc-700 transition"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Loading State */}
        {loading && coins.length === 0 && (
          <div className="text-center py-8 text-sm text-zinc-400">
            Fetching market data from CoinGecko...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-3 bg-red-900/20 border border-red-800/50 rounded-lg text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Success / Data State */}
        {!loading && !error && (
          <div className="space-y-2.5">
            {coins.map((coin) => {
              const isPositive = coin.price_change_percentage_24h >= 0;
              return (
                <div
                  key={coin.id}
                  className="flex items-center justify-between bg-zinc-800/50 border border-zinc-700/50 rounded-xl px-4 py-3"
                >
                  <div>
                    <span className="font-semibold text-zinc-100">{coin.name}</span>
                    <span className="ml-2 text-xs font-mono uppercase text-zinc-500">
                      {coin.symbol}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm font-medium text-zinc-100">
                      ${coin.current_price.toLocaleString()}
                    </div>
                    <div
                      className={`text-xs font-mono ${
                        isPositive ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {coin.price_change_percentage_24h.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}