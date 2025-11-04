import type { pageInfo } from "../lib/types";

// Define the component's props interface
interface TabSelectorProps {
  pages: Record<string, pageInfo>;
  selectedPage: string;
  setSelectedPage: (page: string) => void;
}

function TabSelector({
  pages,
  selectedPage,
  setSelectedPage,
}: TabSelectorProps) {
  return (
    // A subtle, soft "track" for the buttons
    <div className="bg-neutral-100 rounded-xl p-1.5">
      <div className="grid grid-cols-4 gap-1.5">
        {Object.entries(pages).map(([key, page]) => {
          const PageIcon = page.icon;
          const isSelected = selectedPage === key;

          return (
            <button
              key={key}
              onClick={() => setSelectedPage(key)}
              className={`
                relative flex items-center gap-2.5 overflow-hidden rounded-lg p-2.5
                text-sm font-medium
                transition-all duration-200 ease-out
                focus:outline-none 
                focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-100
                ${
                  isSelected
                    ? // --- SELECTED STATE ---
                      `bg-gradient-to-r ${page.gradient} text-white shadow-lg 
                       hover:brightness-105 active:scale-[0.97] active:brightness-100`
                    : // --- UNSELECTED STATE ---
                      `bg-white text-neutral-600 shadow-sm
                       hover:shadow-md 
                       active:scale-[0.97] active:bg-neutral-50 active:shadow-sm`
                }
              `}
            >
              <PageIcon size={18} /> {/* Slightly smaller icon */}
              <span>{page.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TabSelector;