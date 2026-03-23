
import CoinSelectionSection from "./CoinSelectionSection"
import TabSelector from "./TabSelector"
import WithDrawToSection from "./WithDrawToSection"


function MainContent() {


    return (
        
            <form action="">
                <main className="flex flex-col gap-20 px-14 pt-8">
                    <div className="flex flex-col gap-8">
                        <h3 className="text-h3 font-bold">Withdraw</h3>
                        <TabSelector />
                        <div className="flex flex-col gap-6 p-4 rounded-xl border-[1px] border-disabled-tertiary max-w-[39.5rem]">
                            <CoinSelectionSection />
                            <WithDrawToSection />
                        </div>
                    </div>
                </main>
            </form>

        
    )
}

export default MainContent