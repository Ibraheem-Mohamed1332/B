import LeftSidebar, { links } from "../ui/LeftSidebar";
import MainContent from "../ui/MainContent-withdraw";
import RightPanel, { instructions } from "../ui/RightPanel";


function AppLayout() {
    return (
        <div className="grid grid-cols-[18.4375rem_76.1875rem_25.875rem] h-full">
            <LeftSidebar links={links}/>
            <MainContent />
            <RightPanel  instructions={instructions}/>
        </div>
    );
}

export default AppLayout