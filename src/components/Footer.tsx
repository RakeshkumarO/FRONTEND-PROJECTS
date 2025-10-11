import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-400">
  <p>&copy; {currentYear} Rakesh. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
