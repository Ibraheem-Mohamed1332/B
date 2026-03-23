import { useContext, useRef, useEffect } from "react";
import search from "../../assets/search-dis.svg";
import downArrow from "../../assets/down-arrow-dis.svg";
import { coins } from "../../api/mockData";
import SearchResulte from "./SearchResulte";
import { SearchContext } from "../../hooks/SearchProvider";

function SearchField() {
  const {
    selectedCoin,
    selectedIcon,
    query,
    setQuery,
    showResulte,
    setShowResulte,
    focused,
    setFocused,
    setSelectedCoin,
    setSelectedIcon,
    coinFullName,
    isCompleted,
    setIsCompleted,
    
  } = useContext(SearchContext);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  

  const filteredCoins = coins.filter((coin) =>
    coin.name
    .toLowerCase()
    .includes(query.trim().toLowerCase())
    || coin.fullName
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );



  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowResulte(false);
        

        
        if (selectedCoin) {
          setFocused(true);
        } else {
          setFocused(false);
        }
      }
    }
    
    // checking if the proccess of selecting the coin is completed or isn't 
    selectedCoin ? setIsCompleted(false) : setIsCompleted(true)

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedCoin]);

  const handleFocus = () => {
    setShowResulte(true);
    setFocused(true);
    inputRef.current?.focus();
  };

  const handleChange = (e) => {
    const value = e.target.value;

    if (selectedCoin) {
      setSelectedCoin("");
      setSelectedIcon("");
    }

    

    setQuery(value);
    setFocused(true);
    setShowResulte(true);

  };



  return (
    <div ref={containerRef} className="relative w-full max-w-[37.5rem]">
      <div
        className={`flex items-center gap-2 px-[0.625rem] py-4 rounded-xl border transition-colors justify-between text-base-secondary ${
          focused ? "border-base-tertiary" : "border-disabled-tertiary"
        }`}
        onClick={handleFocus}
      >
        <div className="flex gap-2 items-center">
          <img
            src={selectedCoin ? selectedIcon : search}
            alt="Search icon"
            className="w-5 h-5 text-disabled-secondary"
          />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search Coin"
            value={selectedCoin || query}
            onChange={handleChange}
            onFocus={handleFocus}
            className={`bg-transparent outline-none text-h5 ${selectedCoin.length === 3 ? `w-9` : selectedCoin.length === 4 ? `w-[2.75rem]` : `w-full`} ${
              selectedCoin
              ? "text-base-secondary font-bold"
              : "placeholder:text-disabled-secondary"
            }`}
          />

          {selectedCoin && <span className="text-h6 text-disabled-secondary">{coinFullName}</span>}
        </div>

        
        {selectedCoin && <img src={downArrow} />}
      </div>

      {showResulte && (
        <SearchResulte
          filteredCoins={filteredCoins}
          showResulte={true}
          setShowResulte={setShowResulte}
        />
      )}
    </div>
  );
}

export default SearchField;
