import { useContext, useEffect } from "react";
import { SearchContext } from "../../hooks/SearchProvider";
import check from "../../assets/check.svg"
import error from "../../assets/error.svg"


function CoinInfo({ coin }) {
  const {
    setHoveredCoin,
    setSelectedCoin,
    setSelectedIcon,
    setCoinFullName,
    setQuery,
    setFocused,
    setShowResulte,
    setRecentCoins,
    recentCoins,
    setIsCompleted,
    selectedoin
    
  } = useContext(SearchContext);


  const handleClick = () => {
              setSelectedCoin(coin.name);
              setSelectedIcon(coin.icon);
              setHoveredCoin(null)
              setQuery("");
              setFocused(true);
              setCoinFullName(coin.fullName);
              setShowResulte(false);
              const newRecent = [
                { name: coin.name, icon: coin.icon, fullName: coin.fullName },
                ...recentCoins.filter((c) => c.name !== coin.name),
              ].slice(0, 4);
              setRecentCoins(newRecent);
  };

  const displayedNetworks = coin.networks.length > 2 ? coin.networks.slice(0, 2) : coin.networks;

  return (
    <div

      onClick={handleClick}
      className="rounded-xl border-[0.5px] border-disabled-tertiary max-w-[20rem] max-h-[12rem] pt-4  flex flex-col gap-2 cursor-pointer"
    >
      <div className="flex gap-2 items-start px-7">
          <img src={coin.icon} alt=""  style={{width: "26px"}}/>
          <div className="flex flex-col gap-2 w-full">
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h5 className="text-h5 font-bold">{coin.name}</h5>
                  <span className="text-h7 font-regular">{coin.fullName}</span>
                </div>
                <div className="flex gap-1 items-center  max-h-[2rem] bg-base-default rounded-[40px] p-2">
                  <img src={check} alt="" />
                  <span className="text-h7 font-regular">Popular</span>
                </div>
              </div>
              <div className="flex gap-2 text-h7 ">
                  <span className="text-disabled-default">Available Networks</span>
                  <span className="text-[#76B4FF] text-h7">{
                    displayedNetworks.map((network, index) => (
                      <span key={index}>
                        {network.type ? network.type : network}
                        {index < displayedNetworks.length - 1 ? ", " : ""}
                      </span>
                    ))
                    }</span>
              </div>
              <div className="flex justify-between">
                  <div className="flex flex-col w-full">
                    <span className="text-disabled-default text-h7">Estimated Fee</span>
                    <span className="text-h7">{coin.networks[0].estimatedFee}</span>
                  </div>
                  <div className="flex px-10 w-full">
                    <span className="text-h7 text-disabled-default">{coin.speed}</span>
                  </div>
              </div>
          </div>
      </div>
      <div className="flex gap-1 p-2 border-t border-disabled-tertiary items-center">
          <img src={error} alt="" />
          <span className="text-h7 font-regular">Select the correct network to avoid lost funds.</span>
      </div>
    </div>
  );
}

export default CoinInfo;
