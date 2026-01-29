import React from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Form from "./Components/Form";
import Redirector from "./Components/Redirector";

function App() {
  return (
    <div className="flex flex-col bg-[#131313] text-[#737373] select-none transition ">
          <h1 className="fixed text-3xl m-3 active:scale-[.91] transition ">Shorten your links</h1>
      <div className="bg-[#131313] flex h-screen w-screen text-white ">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Form />} />
            <Route path="/:code" element={<Redirector />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
