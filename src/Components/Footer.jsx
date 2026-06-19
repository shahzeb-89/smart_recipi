import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Saffron Kitchen. All rights reserved.
        </p>
        <p className="text-xs mt-1">
          Privacy Policy \    Terms 
        </p>
      </div>
    </footer>
  );
};

export default Footer;
