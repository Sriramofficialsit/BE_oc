import React, { useState } from "react";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen flex items-center justify-center">
      
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Open Modal
      </button>

      
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          
          <div className="bg-white p-6 rounded-lg w-80 shadow-lg relative">
            
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-gray-500"
            >
              ✖
            </button>

            <h2 className="text-xl font-bold mb-4">Fill the Form</h2>

            
            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                className="border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Email"
                className="border p-2 rounded"
              />

              <button
                type="submit"
                className="bg-green-600 text-white p-2 rounded"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
