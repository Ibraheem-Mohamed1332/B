import { useState, useRef, useEffect } from "react";

const INDICATOR_WIDTH = 15; 

function  TabSelector({ tabs = ["Crypto", "Fiat"], initialActive, onTabChange }) {
  const [active, setActive] = useState(initialActive || tabs[0]);
  const tabRefs = useRef({});
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0 });

  useEffect(() => {
    
    const activeTab = tabRefs.current[active];
    if (activeTab) {
      const rect = activeTab.getBoundingClientRect();
      const parentRect = activeTab.parentNode.getBoundingClientRect();
      const left =
        rect.left - parentRect.left + rect.width / 2 - INDICATOR_WIDTH / 2;
      setIndicatorStyle({
        left,
      });
    }
    if (onTabChange) onTabChange(active);
  }, [active, onTabChange]);

  return (
    <div className="relative flex gap-4 text-h7 text-disabled cursor-pointer">
      {tabs.map((tab) => (
        <div
          key={tab}
          ref={(el) => (tabRefs.current[tab] = el)}
          onClick={() => setActive(tab)}
          className={`pb-2 transition-colors ${
            active === tab
              ? "text-base-secondary font-bold"
              : "text-disabled-tertiary"
          }`}
        >
          {tab}
        </div>
      ))}
    
      <div
        className="absolute bottom-0 h-[0.1875rem] bg-base-tertiary transition-all duration-300"
        style={{
          left: indicatorStyle.left,
          width: `${INDICATOR_WIDTH}px`,
        }}
      />
    </div>
  );
}

export default TabSelector;

