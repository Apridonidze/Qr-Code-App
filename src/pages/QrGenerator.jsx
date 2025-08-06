import QRCode from "react-qr-code";
import GenerateInput from "../components/GenerateInput";
import Download from "../components/Download";

import { useState,useRef } from "react";

const QrComp = ( ) => {
    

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
        <div className="qr-container">
            <GenerateInput setInput={setInput} input={input} handleSubmit={handleSubmit}/>
            <QRCode value={qrValue} ref={imgRef} />
            <Download imgRef={imgRef} />
        </div>
    );
};


export default QrComp