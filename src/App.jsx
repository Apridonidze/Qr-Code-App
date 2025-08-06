
import QrGenerator from "./pages/QrGenerator";
import QrReader from "./pages/QrReader";


import { useEffect, useState,useRef } from "react";




const App = () => {




  


  return(
    <div className="app-container">
      <QrGenerator/>
      {/* create header component that redirect user to generate || read qr */}


      <QrReader />


    </div>
  );
};



export default App;