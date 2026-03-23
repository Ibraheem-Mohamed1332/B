import { Transition } from "@headlessui/react";
import { useContext, Fragment } from "react";
import { SearchContext } from "../../hooks/SearchProvider";
import CoinInfo from "./CoinInfo";
import { networks } from "../../api/mockData";

function SearchResulte({ filteredCoins, showResulte }) {
  const {
    setSelectedCoin,
    setSelectedIcon,
    setQuery,
    focused,
    setFocused,
    setShowResulte,
    setRecentCoins,
    recentCoins,
    setCoinFullName,
    hoveredCoin,
    setHoveredCoin,
  } = useContext(SearchContext);

  return (
    <Transition
      as={Fragment}
      show={showResulte}
      enter="transition ease-out duration-200"
      enterFrom="opacity-0 translate-y-2"
      enterTo="opacity-100 translate-y-0"
      leave="transition ease-in duration-150"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 -translate-y-2"
    >
      <div className="absolute top-full mt-2 left-0 w-full z-10 bg-base-main rounded-xl border border-disabled-tertiary shadow-lg">
        <div className="flex flex-col gap-4 px-[0.625rem] py-4 h-[17.875rem]">
          <h6>Coin List</h6>

          <ul className="flex flex-col gap-4 text-h5 font-bold overflow-y-auto overflow-x-hidden scrollbar-custom scroll-smooth pr-2 h-full">
            {filteredCoins.length === 0 ? (
              <li className="text-disabled-tertiary text-h5">
                No results found
              </li>
            ) : (
              filteredCoins.map(
                ({ name, icon }, i, arr) => (
                  <li
                    key={name}
                    onMouseEnter={() => setHoveredCoin(name)}
                    onMouseLeave={() => setHoveredCoin(null)}
                  >
                    {hoveredCoin === name ? (
                      <div>
                        <CoinInfo coin={arr[i]}  />
                      </div>
                    ) : (
                      <div className="flex gap-2 items-center cursor-pointer">
                        <img src={icon} alt={name} className="w-5 h-5" />
                        <span className="truncate">{name}</span>
                      </div>
                    )}
                  </li>
                )
              )
            )}
          </ul>
        </div>
      </div>
    </Transition>
  );
}

export default SearchResulte;
