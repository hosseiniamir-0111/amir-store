import React from "react";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      <main className="flex-grow">
        <HomePage />
      </main>

      <footer className="bg-gray-200 text-center p-4 mt-4">
        &copy; 2025 فروشگاه امیر
      </footer>
    </div>
  );
}

export default App;