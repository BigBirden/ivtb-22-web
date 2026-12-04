import Link from "next/link";

export const Header = () => {
  return (
    <header className="w-screen bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm border-b border-gray-200 flex justify-center items-center">
      <nav className="flex flex-row gap-8 py-4">
        <Link 
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200" 
          href="/summarize"
        >
          New Summary
        </Link>
        <Link 
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200" 
          href="/history"
        >
          History
        </Link>
      </nav>
    </header>
  );
};