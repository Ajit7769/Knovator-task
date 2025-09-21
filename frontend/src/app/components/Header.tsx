/* eslint-disable eqeqeq */
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa6";
import { App_Url, getSidebarContent } from "../utils/static";
import ButtonDropDown from "./ButtonDropDown";
const Header = ({ toggleSidebar, isActive }: any) => {
  const loc = useLocation();
  // const role = user_data?.user?.role;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dropDownActive, setDropDownActive] = useState(false);


  // let path =
  //   loc.pathname.split("/")[1].charAt(0).toUpperCase() +
  //   loc.pathname.split("/")[1].slice(1);
  // let replacedPath: string = capitalizeWords(path.replace(/-/g, " "));
  let pathKey = loc.pathname.split("/")[1];
  pathKey = pathKey.replace(/-/g, "_");
  let replacedPath = `${pathKey}`;

  if (replacedPath === `${pathKey}`) {
    replacedPath = capitalizeWords(pathKey.replace(/_/g, " "));
  }

  function capitalizeWords(input: string): string {
    return input.replace(/\b\w/g, (char: string) => char.toUpperCase());
  }
  const getSidebarList = () => {
    return getSidebarContent();
  };

  const SidebarListing = useMemo(getSidebarList, []);
  const icon1 = SidebarListing?.find((icon) => icon.title === replacedPath);

  return (
    <section
      id="panel-sidebar"
      className={`min-h-[51px] shadow-lg flex items-center pl-3 pr-6 w-full bg-white relative z-`}
    >
      <div className="h-full w-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="font-[700] font-poppins  text-[15px]">{replacedPath}</p>
        </div>
        <div className="flex items-center gap-2">
          <ButtonDropDown
            title={'Ajit Sarwade'}
            img={App_Url.image.boy_profile}
            options={[]}
          />
        </div>
      </div>
    </section>
  );
};

export default Header;
