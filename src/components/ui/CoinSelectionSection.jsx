import { useContext } from "react";
import SearchField from "./SearchField";
import SearchRecents from "./SearchRecentes";
import { SearchContext } from "../../hooks/SearchProvider";
import dropDown from '../../assets/down-arrow.svg'

function CoinSelectionSection() {

  const {
    selectedCoin
  } = useContext(SearchContext)

  return (
    <div className="flex flex-col gap-4">
      <h5 className="text-h5 font-bold">Select Coin</h5>
      <div className="flex flex-col gap-3">
        <SearchField />
        <SearchRecents />
      </div>
    </div>
  );
}

export default CoinSelectionSection;
