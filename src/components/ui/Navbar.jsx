// assets imports
import mainLogo from "../../assets/binance-logo.svg"
import downArrow from "../../assets/down-arrow.svg"
import search from "../../assets/search.svg"
import language from "../../assets/language.svg"
import notifications from "../../assets/notifications.svg"
import deposit from "../../assets/deposit.svg"
import userProfile from "../../assets/user-profile.svg"
import themeDark from "../../assets/theme-dark.svg"
import save from "../../assets/save-ico.svg"


function NavBar() {
    return (
        <nav className="py-3 px-6 flex justify-between items-center max-h-16">
            <div className="left-wrapper flex items-center gap-8"> 
                <img src={mainLogo} alt="binance logo in yellow"  />
                <ul className="flex gap-8 text-h5 bold">
                    <li><a href="#">Buy Crypto</a></li>
                    <li><a href="#">Markets</a></li>
                    <li className="flex items-center">
                        <a href="">Trade</a>
                        <img src={downArrow} alt="" />
                    </li>
                    <li className="flex items-center">
                        <a href="">Features</a>
                        <img src={downArrow} alt="" />
                    </li>
                    <li><a href="#">Earn</a></li>
                    <li className="flex items-center">
                        <a href="">Square</a>
                        <img src={downArrow} alt="" />
                    </li>
                    <li className="flex items-center">
                        <a href="">More</a>
                        <img src={downArrow} alt="" />
                    </li>
                </ul>
            </div>
            <div className=" right-wrapper flex gap-4">
                <img src={search} alt="search icon" />
                <div className="px-3 py-2 flex items-center justify-center bg-base-tertiary text-base-default gap-2 rounded-lg text-h5 bold cursor-pointer">
                    <img src={deposit} alt="deposit icon" />
                    <a href="#">Deposit</a>
                </div>
                <img src={userProfile} alt="search icon" />
                <img src={save} alt="search icon" />
                <img src={notifications} alt="search icon" />
                <img src={language} alt="search icon" />
                <img src={themeDark} alt="search icon" />
            </div>
        </nav>
    )
}

export default NavBar