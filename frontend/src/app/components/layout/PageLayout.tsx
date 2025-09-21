import React from 'react';
import Scrollbar from '../Scrollbar';
import { useLocation } from 'react-router-dom';


interface IPageLayout {
  children: React.ReactNode;
  className?: string;
  badge? : boolean;
}


const PageLayout: React.FC<IPageLayout> = (prop) => {
  const location = useLocation();
  const pathSegments = location.pathname
    .split('/')
    .filter((seg) => seg !== '');
  
  return (
    <React.Fragment>
      <div className='bg-slate-50 h-screen'>
        <Scrollbar style={{ height: `calc(100vh - 90px)` }}>
          <div className={`${prop?.className} w-[97%] rounded-lg overflow-auto mx-3 px-2 py-1`}>
            {prop.children}
          </div>
        </Scrollbar>
      </div>
    </React.Fragment>
  );
};

export default PageLayout;
