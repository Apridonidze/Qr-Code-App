import QRCode from "react-qr-code";
import GenerateInput from "../components/GenerateInput";
import Download from "../components/Download";

import { useState,useRef } from "react";

const QrComp = ( ) => {
    

  const [input,setInput] = useState('')
  const [inputErr, setInputErr] = useState('')
  const [qrValue, setQrValue] = useState('')
  const imgRef = useRef(null)



  const handleSubmit = (e) => {
    e.preventDefault()


    if(input.trim('') === '' || null || undefined){

      setInputErr('Empty Input...')  
      setInput('')

    }
        
    
    
    if(input.startsWith('https://') == true || input.startsWith('http://') == true || input.startsWith('www.https://') == true  || input.startsWith('www.http://') == true ){
        
        const filteredInput = input.replace(/\s/g , '')
        setQrValue(filteredInput)
      
        setInputErr('')
        setInput('')

    }else {
            
        setInputErr('Input Should Be Url...')
    
    }

  
  }


    return(
        <div className="qr-container container d d-flex flex-column m-2 w-40 border border-1 rounded-4 justify-content-center">
            <GenerateInput setInput={setInput} input={input} inputErr={inputErr} handleSubmit={handleSubmit}/>
        <div className="svg-container container d d-flex align-items-center justify-content-center">
            <QRCode value={qrValue} ref={imgRef} className="d d-flex w-50 border border-1 rounded-3 m-2 p-3 " />
        </div>
            <Download imgRef={imgRef} />
        </div>
    );
};


export default QrComp