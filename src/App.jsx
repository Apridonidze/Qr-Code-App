import Input from "./components/Input";
import QrComp from "./components/QRComp";
import QRImageReader from "./components/QRImageReader";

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
      <Input setInput={setInput} input={input} handleSubmit={handleSubmit}/>
      <QrComp qrValue={qrValue} imgRef={imgRef} />

      <button onClick={downloadImg}>Download</button>


      <QRImageReader />


    </div>
  );
};



export default App;