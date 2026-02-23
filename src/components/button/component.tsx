'use client';


import { useState } from 'react';

export default function Button() {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  return (
    <button
      className={`py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-700 ${isClicked ? 'bg-green-500' : ''}`}
      onClick={handleClick}
    >
      {isClicked ? 'Clicked' : 'Click me'}
    </button>
  );
}
