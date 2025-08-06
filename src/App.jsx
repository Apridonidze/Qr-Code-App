import Input from "./components/GenerateInput";
import QrGenerator from "./pages/QrGenerator";
import QrReader from "./pages/QrReader";


import { useEffect, useState,useRef } from "react";




const App = () => {




  const [input,setInput] = useState('')
  const [qrValue, setQrValue] = useState('')
  const imgRef = useRef(null)

  



  const handleSubmit = (e) => {
    e.preventDefault()


    if(input.trim('') === '' || null || undefined){

      console.log('empty')
      setInput('')

    }else {

      const filteredInput = input.replace(/\s/g , '')
      setQrValue(filteredInput)
      
      setInput('')

    }

  
  }


  


  return(
    <div className="app-container">
      <QrGenerator setInput={setInput} input={input} qrValue={qrValue} imgRef={imgRef} handleSubmit={handleSubmit} />
      {/* create header component that redirect user to generate || read qr */}


      <QrReader />


    </div>
  );
};



export default App;