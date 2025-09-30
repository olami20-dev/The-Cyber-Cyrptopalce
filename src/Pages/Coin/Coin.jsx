import React, { useContext, useState, useEffect } from 'react';
import '../Coin/Coin.css';
import { useParams } from 'react-router-dom';
import { CoinContext } from '../../Context/CoinContext';
import LineChart from '../../components/LineChart/LineChart';

const Coin = () => {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);
  const [coinHistoricalData, setCoinHistoricalData] = useState(null);
  const { currency } = useContext(CoinContext);

  const fetchCoinHistoricalData = async () => {
    const options = { method: 'GET', headers: { accept: 'application/json' } };
    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=7&interval=daily `,
      options
    )
      .then((res) => res.json())
      .then((res) => setCoinHistoricalData(res))
      .catch((err) => console.error(err));
  };

  const fetchCoinData = async () => {
    const options = { method: 'GET', headers: { accept: 'application/json' } };
    fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
      .then((res) => res.json())
      .then((res) => setCoinData(res))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchCoinData();
    fetchCoinHistoricalData();
  }, [currency, coinId]); // include coinId so it refetches when URL changes

  // Show spinner while data is loading
  if (!coinData || !coinHistoricalData) {
    return (
      <div className="spinner">
        <div className="spin"></div>
      </div>
    );
  }

  return (
    <div className="coin">
      <div className="coin-name">
        <img src={coinData?.image?.large} alt={coinData?.name} />
        <p>
          <b>
            {coinData?.name} ({coinData?.symbol?.toUpperCase()})
          </b>
        </p>
      </div>

      <div className="coin-chart">
        <LineChart coinHistoricalData={coinHistoricalData} />
      </div>

        <div className="coin-info">
          <ul>
            <li>Crypto Market Rank</li>
            <li>{coinData?.market_cap_rank}</li>
          </ul>

            <ul>
            <li>Current Price</li>
            <li>{currency.symbol}{coinData?.market_data?.current_price[currency.name].toLocaleString()}</li>
          </ul>
           <ul>
            <li>Market Cap</li>
            <li>{currency.symbol}{coinData?.market_data?.market_cap[currency.name].toLocaleString()}</li>
          </ul>
           <ul>
            <li>24 Hour high</li>
            <li>{currency.symbol}{coinData?.market_data?.high_24h[currency.name].toLocaleString()}</li>
          </ul>
           <ul>
            <li>24 Hour low</li>
            <li>{currency.symbol}{coinData?.market_data?.low_24h[currency.name].toLocaleString()}</li>
          </ul>
        </div>
    </div>
  );
};

export default Coin;
