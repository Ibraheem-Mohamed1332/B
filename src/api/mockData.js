import BTC from "../assets/BTC.svg";
import ETH from "../assets/ETH.svg";
import USDT from "../assets/USDT.svg";
import BNB from "../assets/BNB.svg";
import SOL from "../assets/SOL.svg";
import XRP from "../assets/XRP.svg";
import MATIC from "../assets/MATIC.svg";
import DOGE from "../assets/DOGE.svg";
import ADA from "../assets/ADA.svg";
import AVAX from "../assets/AVAX.svg";
import WLD from "../assets/WLD.svg";
import SHIB from "../assets/SHIB.svg";
import USDC from "../assets/USDC.svg";
import LTC from "../assets/LTC.svg";
import DAI from "../assets/DAI.svg";
import ARB from "../assets/ARB.svg";
import OP from "../assets/OP.svg";


export const userBalance = {
  BTC: 0.5432,
  ETH: 1.23,
  USDT: 1200.00,
}

export const withdrawFees = {
  BTC: 0.0005,
  ETH: 0.003,
  USDT: 5.00,
}

export const networks = {
  BTC: ['BTC', 'BEP20'],
  ETH: ['ERC20', 'BEP20'],
  USDT: ['ERC20', 'TRC20', 'BEP20'],
}

export const userInfo = {
  id: "u001",
  name: "ibraheem",
  KYC: true,
  emailVerified: true
}

export const coins = [
  {
    name: "BTC",
    fullName: "Bitcoin",
    symbol: "BTC",
    icon: BTC,
    networks: [
      { name: "Bitcoin", type: "BTC", estimatedFee: "1.20 USD" },
      { name: "Lightning Network", type: "LN", estimatedFee: "0.02 USD" }
    ]
  },
  {
    name: "ETH",
    fullName: "Ethereum",
    symbol: "ETH",
    icon: ETH,
    networks: [
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.50 USD" },
      { name: "Arbitrum", type: "ARB-ERC20", estimatedFee: "0.30 USD" },
      { name: "Optimism", type: "OP-ERC20", estimatedFee: "0.35 USD" },
      { name: "Polygon", type: "Polygon", estimatedFee: "0.10 USD" }
    ]
  },
  {
    name: "USDT",
    fullName: "Tether USD",
    symbol: "USDT",
    icon: USDT,
    networks: [
      { name: "BNB Smart Chain", type: "BEP-20", estimatedFee: "0.29 USD" },
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.50 USD" },
      { name: "TRON", type: "TRC-20", estimatedFee: "0.10 USD" },
      { name: "Solana", type: "SPL", estimatedFee: "0.01 USD" }
    ]
  },
  {
    name: "BNB",
    fullName: "Binance Coin",
    symbol: "BNB",
    icon: BNB,
    networks: [
      { name: "BNB Smart Chain", type: "BEP-20", estimatedFee: "0.25 USD" },
      { name: "Ethereum", type: "ERC-20", estimatedFee: "4.20 USD" }
    ]
  },
  {
    name: "SOL",
    fullName: "Solana",
    symbol: "SOL",
    icon: SOL,
    networks: [
      { name: "Solana", type: "SPL", estimatedFee: "0.01 USD" }
    ]
  },
  {
    name: "XRP",
    fullName: "Ripple",
    symbol: "XRP",
    icon: XRP,
    networks: [
      { name: "Ripple", type: "XRP", estimatedFee: "0.20 USD" }
    ]
  },
  {
    name: "MATIC",
    fullName: "Polygon",
    symbol: "MATIC",
    icon: MATIC,
    networks: [
      { name: "Polygon", type: "Polygon", estimatedFee: "0.08 USD" },
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.40 USD" }
    ]
  },
  {
    name: "DOGE",
    fullName: "Dogecoin",
    symbol: "DOGE",
    icon: DOGE,
    networks: [
      { name: "Dogecoin", type: "DOGE", estimatedFee: "0.15 USD" }
    ]
  },
  {
    name: "ADA",
    fullName: "Cardano",
    symbol: "ADA",
    icon: ADA,
    networks: [
      { name: "Cardano", type: "ADA", estimatedFee: "0.10 USD" }
    ]
  },
  {
    name: "AVAX",
    fullName: "Avalanche",
    symbol: "AVAX",
    icon: AVAX,
    networks: [
      { name: "Avalanche C-Chain", type: "AVAX-C", estimatedFee: "0.05 USD" }
    ]
  },
  {
    name: "WLD",
    fullName: "Worldcoin",
    symbol: "WLD",
    icon: WLD,
    networks: [
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.50 USD" },
      { name: "Optimism", type: "OP-ERC20", estimatedFee: "0.30 USD" }
    ]
  },
  {
    name: "SHIB",
    fullName: "Shiba Inu",
    symbol: "SHIB",
    icon: SHIB,
    networks: [
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.40 USD" }
    ]
  },
  {
    name: "USDC",
    fullName: "USD Coin",
    symbol: "USDC",
    icon: USDC,
    networks: [
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.50 USD" },
      { name: "BNB Smart Chain", type: "BEP-20", estimatedFee: "0.30 USD" },
      { name: "Polygon", type: "Polygon", estimatedFee: "0.08 USD" },
      { name: "Solana", type: "SPL", estimatedFee: "0.01 USD" }
    ]
  },
  {
    name: "LTC",
    fullName: "Litecoin",
    symbol: "LTC",
    icon: LTC,
    networks: [
      { name: "Litecoin", type: "LTC", estimatedFee: "0.10 USD" }
    ]
  },
  {
    name: "DAI",
    fullName: "Dai Stablecoin",
    symbol: "DAI",
    icon: DAI,
    networks: [
      { name: "Ethereum", type: "ERC-20", estimatedFee: "3.20 USD" },
      { name: "BNB Smart Chain", type: "BEP-20", estimatedFee: "0.20 USD" },
      { name: "Polygon", type: "Polygon", estimatedFee: "0.05 USD" }
    ]
  },
  {
    name: "ARB",
    fullName: "Arbitrum",
    symbol: "ARB",
    icon: ARB,
    networks: [
      { name: "Arbitrum", type: "ARB-ERC20", estimatedFee: "0.25 USD" }
    ]
  },
  {
    name: "OP",
    fullName: "Optimism",
    symbol: "OP",
    icon: OP,
    networks: [
      { name: "Optimism", type: "OP-ERC20", estimatedFee: "0.28 USD" }
    ]
  }
]
  .map(coin => {
    
    const speeds = ["slow", "normal", "fast", "instant"];
    
    // assign a random speed to the coin
    const randomSpeed = speeds[Math.floor(Math.random() * speeds.length)];
    return {
      ...coin,
      speed: randomSpeed,
      networks: coin.networks.map(({ speed, ...rest }) => rest)
    };
  });
