import { useContext } from "react";
import { SearchContext } from "../../hooks/SearchProvider";
import info from "../../assets/info.svg"
import TabSelector from "./TabSelector";
import InputField from "./InputField";

function WithDrawToSection() {

    const {
        isCompleted,
        withDrawAddress
    } = useContext(SearchContext)

    return (
            isCompleted ? (
        <div className="flex gap-2 opacity-50 text-disabled-secondary text-h5 font-bold">
            <h5>Withdraw To</h5>
            <img src={info} alt="" style={{width: "20px"}} />
        </div>
    ) : (

        <div className="flex flex-col gap-4">
            <div className="flex gap-2 opacity-100 text-base-secondarye-secondary text-h5 font-bold">
                <h5>Withdraw To</h5>
                <img src={info} alt="" style={{width: "20px"}} />
            </div>
            <TabSelector tabs={["Address","Binance User"]} />
            <InputField placeHolder={"Enter Address"} value={withDrawAddress}/>
        </div>

    )
    )
}

export default WithDrawToSection;