import { useContext } from "react"
import { SearchContext } from "../../hooks/SearchProvider"

function InputField({dropDown,placeHolder,icons,value}) {

    const {
        query,
        setQuery,
        withDrawAddress,
        setWithDrawAddress,
        focused,
        setFocused
    } = useContext(SearchContext)
    
    const handleChange = (e) => {
    const value = e.target.value;

    // if (selectedCoin) {`
    //     setSelectedCoin("");
    //     setSelectedIcon("");
    // }

    

    setQuery(value);
    setFocused(false);
    

};

    return (
        <div className="py-3.5 px-2.5 rounded-xl border border-disabled-tertiary flex items-center justify-between text-base-secondary">
            <input type="text"
                    placeholder={placeHolder}
                    value={value || query}
                    onChange={handleChange}
                    className="bg-transparent outline-none text-h5 w-full font-bold placeholder:text-disabled-secondary placeholder:font-regular"
            />
        </div>
    )
}

export default InputField