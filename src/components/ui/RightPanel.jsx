
import photo1 from "../../assets/photo1.png"
import photo2 from "../../assets/photo2.png"
import photo3 from "../../assets/photo3.png"
import photo4 from "../../assets/photo4.png"
import InstructionsVideo from "./InstructionsVideo"

const instructions = [
    {id:1 , title: "How to Withdraw crypto?" , type: "vid" ,   dur: "4:10", pic: photo1, rotate: false, translate: false},
    {id:2 , title: "How to find my transactions ID (TxID)?" , type: "artc" ,  dur: "5 min read", pic: photo2, rotate: true, translate: false},
    {id:3 , title: "Deposit & Withdrawal Statues query" , type: "artc" ,  dur: "10 min read", pic: photo3, rotate: false, translate: false},
    {id:4 , title: "How to Recover My BEP-20 Tokens?" , type: "artc" ,  dur: "10 min read", pic: photo4, rotate: false, translate: true}
]


function RightPanel({ instructions }) {
    return (
        <aside className="px-8 py-4 text-base-secondary">
            <div className="flex flex-col gap-4">
                <h4 className="text-h4 font-bold">FAQ</h4>
                <div className="flex flex-col gap-4">
                    {instructions.map( vid => 
                        <InstructionsVideo {...vid} key={vid.id} />
                    )}
                </div>
            </div>
        </aside>
    )
}

export default RightPanel
export { instructions }