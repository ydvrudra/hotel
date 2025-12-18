import React, { useState, useEffect } from 'react';

const Loginpopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };
  return (
    <>
     {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 cursor-pointer">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-sm w-full relative">
            <h2 className="text-xl font-bold mb-4">Welcome!</h2>
            <p className="mb-4">This is an automatic popup after the page reloads.</p>
            <button
              onClick={closePopup}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Close
            </button>
            <button
              onClick={closePopup}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              &times;
            </button>
          </div>
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={closePopup}
          ></div>
        </div>
      )}
    </>

  );
};

export default Loginpopup;
