import Input from "./components/GenerateInput";
import QrGenerator from "./pages/QrGenerator";
import QrReader from "./pages/QrReader";

import { saveSvgAsPng } from 'save-svg-as-png';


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


  const downloadImg = ( ) => {

    saveSvgAsPng(imgRef.current , 'qr-code.png', {scale : 12} )

  }


  return(
    <div className="app-container">
      <QrGenerator qrValue={qrValue} imgRef={imgRef} />

      {/* <button onClick={downloadImg}>Download</button>*/}


      <QrReader />


    </div>
  );
};



export default App;