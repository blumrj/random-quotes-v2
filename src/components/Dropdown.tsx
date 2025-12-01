type DropdownPropTypes = {
  title: string;
  name: string;
  items: string[];
  selectedItem: string;
  handleItemChange: (item: string) => void;
};

const Dropdown = ({
  title,
  name,
  items,
  selectedItem,
  handleItemChange,
}: DropdownPropTypes) => {

    
  return (
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-primary m-1">
        {title}
        <svg
          width="12px"
          height="12px"
          className="inline-block h-2 w-2 fill-current opacity-60"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
        >
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
        </svg>
      </div>
      <ul
        tabIndex={-1}
        className="dropdown-content bg-secondary text-secondary-content rounded-box z-1 w-52 p-2 shadow-2xl"
      >
        {items.map((item) => {
          return (
            <li key={item}>
              <input
                type="radio"
                name={name}
                className="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label={item}
                value={item}
                checked={selectedItem === item}
                onChange={() => handleItemChange(item)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Dropdown;
