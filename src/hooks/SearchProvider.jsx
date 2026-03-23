import { createContext, useState } from "react";

const SearchContext = createContext();

function SearchProvider({ children }) {
  const [selectedCoin, setSelectedCoin] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("");
  const [query, setQuery] = useState("");
  const [showResulte, setShowResulte] = useState(false);
  const [focused, setFocused] = useState(false);
  const [clicked, setCLicked] = useState(false);
  const [recentCoins, setRecentCoins] = useState([])
  const [coinFullName, setCoinFullName] = useState("")
  const [isCompleted, setIsCompleted] = useState(false)
  const [hoveredCoin, setHoveredCoin] = useState(null)
  const [withDrawAddress,setWithDrawAddress] = useState("")

  return (
    <SearchContext.Provider
      value={{
        selectedCoin,
        setSelectedCoin,
        selectedIcon,
        setSelectedIcon,
        query,
        setQuery,
        showResulte,
        setShowResulte,
        focused,
        setFocused,
        clicked,
        setCLicked,
        recentCoins,
        setRecentCoins,
        coinFullName,
        setCoinFullName,
        isCompleted,
        setIsCompleted,
        hoveredCoin,
        setHoveredCoin,
        withDrawAddress,
        setWithDrawAddress
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export default SearchProvider;
export { SearchContext };
