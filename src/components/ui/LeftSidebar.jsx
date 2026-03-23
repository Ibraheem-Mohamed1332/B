import SidebarLink from "./SidebarLinks"
import depositIcon from "../../assets/deposit-sb.svg"
import withdrawIcon from "../../assets/withdraw-sb.svg"


const links = [
  { to: "/deposit", label: "Deposit", icon: depositIcon },
  { to: "/withdraw", label: "Withdraw", icon: withdrawIcon },
];

function LeftSidebar({ links }) {



    return (
        <aside className="pt-8 flex flex-col">
            {links.map(link => <SidebarLink {...link} key={link.label}/>)}
        </aside>
    )
}

export default LeftSidebar
export { links }