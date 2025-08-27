import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [asc, setAsc] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: { vs_currency: "usd", per_page: 10, page: 1 },
        }
      );
      setCoins(res.data);
    } catch (err) {
      console.error("Error fetching coins:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sortCoins = () => {
    setCoins(
      [...coins].sort((a, b) =>
        asc
          ? a.current_price - b.current_price
          : b.current_price - a.current_price
      )
    );
    setAsc(!asc);
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <button onClick={sortCoins}>sort by price {asc ? "↑" : "↓"}</button>
      <table
        border="1"
        cellPadding="10"
        style={{ width: "100%", marginTop: 15 }}
      >
        <thead>
          <tr>
            <th>name</th>
            <th>symbol</th>
            <th>price</th>
            <th>market cap</th>
            <th>24h %</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.symbol}</td>
              <td>${c.current_price}</td>
              <td>${c.market_cap}</td>
              <td>{c.price_change_percentage_24h.toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
