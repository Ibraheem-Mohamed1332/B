import { useContext } from "react";
import { SearchContext } from "../../hooks/SearchProvider";

function SearchRecents() {
  const {
    recentCoins,
    setSelectedCoin,
    setSelectedIcon,
    setRecentCoins,
    setCoinFullName
  } = useContext(SearchContext);

  return (
    <div className="flex items-center gap-4">
      <span className="text-disabled-tertiary text-h6 font-regular">Recent:</span>
      <ul className="flex gap-4">
        {recentCoins.map(({ name, icon, fullName }) => (
          <li
            key={name}
            onMouseDown={() => {
              setSelectedCoin(name);
              setSelectedIcon(icon);
              setCoinFullName(fullName)
              
              

              const selectedCoin = { name, icon, fullName };
              const updated = [selectedCoin, ...recentCoins.filter(c => c.name !== name)].slice(0, 3);
              setRecentCoins(updated);
            }}
            className="flex gap-2 py-1 px-2 border-[0.3px] border-disabled-tertiary text-h6 bg-base-default items-center rounded-lg w-fit cursor-pointer"
          >
            <img src={icon} alt={name} className="w-[0.875rem]" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchRecents;
