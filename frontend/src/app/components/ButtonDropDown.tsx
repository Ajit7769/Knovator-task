import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";

interface DropdownProps {
  withoutTitle?: boolean;
  className?: string;
  options?: object[];
  value?: any[];
  onChildClick?: (value: any) => void;
  onChange?: (value: any) => void;
  onImageClick?: () => void;
  isCheck?: boolean;
  menuTitle?: any;
  theme?: "list" | "cols";
  place?: "end" | "start";
  title?: string;
  img?: string;
  icon?: string;
  listClassName?: string;
}

const ButtonDropDown: React.FC<DropdownProps> = (props) => {
  const {
    options,
    isCheck,
    theme = "list",
    place = "end",
    title,
    img,
    listClassName,
  } = props;

  const [showMenu, setShowMenu] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const callShowMenu = () => setShowMenu(!showMenu);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>, data: any) => {
    const allValue = props?.value || [];
    let listValue: any[] = [];

    const checkFind = allValue.some((item) => item.value === data.value);
    if (checkFind) {
      listValue = allValue.filter((item) => item.value !== data.value);
    } else {
      listValue = [...allValue, data];
    }

    props.onChange?.(listValue);
  };

  const onSelect = (item: any) => {
    props.onChange?.(item);
    callShowMenu(); // close the dropdown
  };

  const ListOptions = ({ children, className, onClick }: any) => {
    if (theme === "list") {
      return (
        <li className={`${className} options-theme-${theme}`} onClick={onClick}>
          {children}
        </li>
      );
    }
    if (theme === "cols") {
      return (
        <div
          className={`${className} options-theme-${theme}`}
          onClick={onClick}
        >
          {children}
        </div>
      );
    }
    return null;
  };

  const callOptionList = (item: any, index: number) => {
    const hasChildren =
      Array.isArray(item.children) && item.children.length > 0;

    if (isCheck) {
      const checkSelect = props?.value?.find(
        (item1) => item?.value === item1.value
      );
      return (
        <ListOptions key={index}>
          <label
            htmlFor={`${item?.label}_${index}`}
            className={`option ${item?.label}_${index}`}
          >
            <input
              type="checkbox"
              checked={!!checkSelect}
              onChange={(e) => onChange(e, item)}
              id={`${item?.label}_${index}`}
              className="mr-2"
            />
            {item?.img && (
              <img
                src={item?.img}
                alt="Option"
                className="object-cover h-7 w-7 border rounded-full shadow-lg"
                style={{ objectPosition: "center" }}
              />
            )}
            <span className="option-text">{item?.label || item?.name}</span>
          </label>
        </ListOptions>
      );
    }

    return (
      <div key={index} className="relative">
        <ListOptions
          className={`option flex justify-between items-center ${index !== (options ?? [])?.length - 1 ? "border-b" : ""
            } !py-2 min-w-[170px]`}
          onClick={(e : any) => {
            e.stopPropagation();
            if (hasChildren) {
              // Toggle submenu only
              setOpenSubMenu(openSubMenu === item.value ? null : item.value);
            } else {
              onSelect(item); // Will close dropdown
            }
          }}
        >
          <div className="flex items-center gap-2">
            {item?.img && (
              <img
                src={item?.img}
                alt="Option"
                className="h-7 w-7 rounded-full"
              />
            )}
            <span>{item?.label}</span>
          </div>
          {hasChildren && (
            <FaAngleDown
              className={`transition-transform duration-300 ${openSubMenu === item.value ? "rotate-180" : ""
                }`}
            />
          )}
        </ListOptions>

        {/* Submenu */}
        {hasChildren && openSubMenu === item.value && (
          <ul className="border-b border-gray-200 mx-2 rounded-sm border mt-1">
            {item.children.map((sub: any, subIndex: number) => (
              <li
                key={subIndex}
                className={`px-4 py-2 border-b hover:bg-gray-100 cursor-pointer text-left ${sub?.value === localStorage?.getItem('i18nextLng') ? 'bg-[#F3F5F7]' : ''}`}
                onClick={(e) => {
                  e.stopPropagation(); // Keep dropdown open during bubbling
                  props.onChange?.(sub); // Optional: update selection
                  props.onChildClick?.(sub.value); // Notify parent
                  callShowMenu(); // CLOSE dropdown after selecting child
                }}
              >
                <div className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-3">
                    {sub?.img && (
                      <img
                        src={sub?.img}
                        alt="Option"
                        className="h-5 w-5 rounded-full"
                      />
                    )}
                    <span>{sub?.label}</span>
                  </div>
                  <div className="">
                    <input
                      type="radio"
                      checked={sub?.value === localStorage?.getItem('i18nextLng')}
                      readOnly
                      className="accent-blue-500 cursor-pointer"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className={`dropdown-wrapper ${props?.className}`}>
      <div
        onClick={(e) => {
          e.stopPropagation();
          callShowMenu();
          props.onImageClick?.();
        }}
        className={`select-menu place-${place} ${listClassName} ${showMenu ? "active" : ""
          }`}
      >
        {/* Button display */}
        {props?.withoutTitle && !title ? (
          img && (
            <img
              src={img}
              alt="App Logo"
              className={`object-cover h-[18px] w-[18px]  cursor-pointer ${props?.withoutTitle
                ? ""
                : "h-5 w-5  border rounded-full shadow-lg"
                }`}
              style={{ objectPosition: "center" }}
            />
          )
        ) : (
          <div
            className="flex items-center gap-3 bg-gray-100 p-2 px-3 rounded-md cursor-pointer overflow-hidden"
            onClick={callShowMenu}
          >
            {img && (
              <img
                src={img}
                alt="App Logo"
                className="object-cover h-5 w-5 border rounded-full shadow-lg"
                style={{ objectPosition: "center" }}
                onClick={(e) => {
                  e.stopPropagation();
                  props.onImageClick?.();
                }}
              />
            )}
            <span className="font-[400] text-sm font-arial">{title}</span>
            <FaAngleDown
              className={`transition-transform duration-300 ${showMenu ? "rotate-180" : "rotate-0"
                }`}
            />
          </div>
        )}

        {/* Dropdown content */}
        {options?.length ? (
          <ul
            className={`options ${showMenu ? (theme === "cols" ? "flex" : "") : ""
              }`}
          >
            {props?.menuTitle && (
              <ListOptions className="option-label">
                <span className="option-text text-sm font-[600] border-dropdown border-b">
                  {props?.menuTitle}
                </span>
              </ListOptions>
            )}
            <div className="options-row">
              {options?.map((item: any, index: number) =>
                callOptionList(item, index)
              )}
            </div>
          </ul>
        ) : null}
      </div>

      {/* Backdrop */}
      {showMenu && <div className="backdrop" onClick={callShowMenu}></div>}
    </div>
  );
};

export default ButtonDropDown;
