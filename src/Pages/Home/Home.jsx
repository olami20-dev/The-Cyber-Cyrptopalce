import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../Context/CoinContext'
import {Link} from 'react-router-dom'



const Home = () => {

const { allCoins, currency } = useContext(CoinContext)
const [displayCoin, setDisplayCoin] = useState([]);
const [searchTerm, setSearchTerm] = useState("");

const searchHandler = async (e) => {
  e.preventDefault();
  const filteredCoins = await allCoins.filter((item) => { return item.name.toLowerCase().includes(searchTerm.toLowerCase()); }); 
  setDisplayCoin(filteredCoins); 
}
const inputHandler = (e) => {
  setSearchTerm(e.target.value);
  if(e.target.value === ""){
    setDisplayCoin(allCoins);
  }
};

useEffect(() =>{
  setDisplayCoin(allCoins);
},[allCoins])
  return (
    <div>
      <div className="home">
        <div className="hero">
          <h1>Largest <br/> Cryptocurrency Marketplace</h1>
          <p>Welcome to the future of finance . Sign up now to explore more about cryptos.</p>
          <form  onSubmit={searchHandler}>
            <input onChange={inputHandler} list='coinList' type="text" value={searchTerm} placeholder="Search crypto....." required />

                <datalist id='coinList'>
                  {allCoins.map((item, index) => (
                    <option key={index} value={item.name} />
                  ))}
                </datalist>

            <button type="submit">Search</button>
          </form>
        </div>
        <div className="crypto-table">
          <div className="table-layout">
            <p>#</p>
            <p>Coins</p>
            <p>Price</p>
            <p style={{textAlign: "center"}} >24h Change</p>
            <p className='market-cap'>Market Cap</p>

          </div> 
          {
            displayCoin.slice(0,10).map((item , index) => (
              <Link to={`/coin/${item.id}`} className="table-layout" key={index} >
                <p>{item.market_cap_rank}</p>
                <div>
                  <img src={item.image} alt={item.name} className='coin-image' />
                   <p>{item.name + " - " + item.symbol}</p>
               
                </div>
                <p> {currency.symbol}  {item.current_price.toLocaleString()} </p>
                <p style={{textAlign: "center"}} className={item.price_change_percentage_24h > 0 ? 'green' : 'red'} > {Math.floor(item.price_change_percentage_24h*100)/100}</p>
                <p className='market-cap'>{currency.symbol}{item.market_cap.toLocaleString()}</p>
              </Link>
            ))}
          
        </div>
      </div>
    </div>
  )
}

export default Home
