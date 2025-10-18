import React from 'react';

const DaisyNav = ({route}) => {
  return (
    <li className='mr-10 pl-7 hover:bg-amber-200 hover:rounded-3xl font-bold border-b-2  text-black items-center'>
      <a href={route.path}>{route.name}</a>
    </li>
  );
};

export default DaisyNav;