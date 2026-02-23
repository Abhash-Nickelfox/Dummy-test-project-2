'use client';


import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center py-4 bg-gray-100">
      <h1 className="text-3xl font-bold">ABCDE</h1>
      <button
        className="lg:hidden flex justify-center w-8 h-8 bg-gray-200 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      <ul
        className={`lg:flex flex-grow justify-end ${
          isOpen ? 'block' : 'hidden'
        } lg:block`}
      >
        <li className="lg:ml-4">
          <a
            href="#"
            className="text-lg font-medium text-gray-600 hover:text-gray-900"
          >
            Home
          </a>
        </li>
        <li className="lg:ml-4">
          <a
            href="#"
            className="text-lg font-medium text-gray-600 hover:text-gray-900"
          >
            About
          </a>
        </li>
      </ul>
    </nav>
  );
}
