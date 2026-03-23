import { NavLink } from "react-router-dom";


function SidebarLink({to, label, icon}) {


    return (
        <NavLink to={to} className={({ isActive }) => 
            `px-6 py-4 flex items-center gap-2 rounded-tr-xl rounded-br-xl text-h5 font-bold hover:bg-base-default transition-colors
            ${isActive && `bg-base-default` }`
        }>
            <img src={icon} alt="" />
            <span>{label}</span>
        </NavLink>
    )
}

export default SidebarLink