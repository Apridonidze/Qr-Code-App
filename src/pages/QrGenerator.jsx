import GenerateInput from "../components/GenerateInput";
import Download from "../components/Download"; //components

import QRCode from "react-qr-code"; //package


import { useState,useRef } from "react"; //react hooks

const QrComp = ( ) => {
    

  const [input,setInput] = useState('') //user input
  const [inputErr, setInputErr] = useState('') // input error text
  const [qrValue, setQrValue] = useState('') // value for QRCode 
  const imgRef = useRef(null) //ref for image to download it easily



  const handleSubmit = (e) => {
    e.preventDefault() //prevents rendering on function mount


    if(input.trim('') === '' || null || undefined){

      setInputErr('Empty Input...');
      setInput('');
    }; //returns inputError if input is empty || null || undefined 
        
    
    
    if(input.startsWith('https://') == true || input.startsWith('http://') == true || input.startsWith('www.https://') == true  || input.startsWith('www.http://') == true ){
        
        const filteredInput = input.replace(/\s/g , '');
        setQrValue(filteredInput);
      
        setInputErr('');
        setInput('');

        //checks if input starts with http(s) || www.http(s) to prevent user from inserting anything except link  

    }else {
            
        setInputErr('Input Should Be Url...') //returns input error if user does not insert valid input
    };

  
  };


    return(
        <div className="qr-container container d d-flex flex-column m-2 w-40 border border-2 rounded-4 justify-content-center border-secondary">
            <GenerateInput setInput={setInput} input={input} inputErr={inputErr} handleSubmit={handleSubmit}/>
        <div className="svg-container container d d-flex align-items-center justify-content-center border border-1 w-auto rounded-3 p-3">
            <QRCode value={qrValue} ref={imgRef} />
        </div>
            <Download imgRef={imgRef} />
        </div>
    );
}; //renders Inputs, QrCode , Download components


export default QrComp;