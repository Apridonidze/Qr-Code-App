import { useState } from 'react'; //react hooks

import ReaderInput from '../components/ReaderInput';
import ReaderOutput from '../components/ReaderOutput'; //components

import QrScanner from 'qr-scanner'; //package

function QrReader() {

  const [imgPath,setImgPath] = useState(''); //img path that is changed via form file
  const [readerResult,setReaderResult] = useState(''); //result from qr reader
  const [err, setErr] = useState(''); // qr reader error


  
  const HandleImageChange = async (e) => {
    
    const img = await e.target.files[0]; //gets image path from form file
    setImgPath(img); //sets image path in state

    const result = await QrScanner.scanImage(imgPath)
    .then(result => {setReaderResult(result)})
    .catch(err => {setErr(`Error : ${err}. Please Try Again or Select Different File` || "No Qr Code Detected" )}); //scans image and returs result || error

  }; // async fucntion (so it get results when components are fully loaded and erros will happen less because of it). handles form file change , sets img data to imgPath , scans it and returns result || error


  



  return (

      <div className="qr-reader-container container d d-flex flex-column m-2 p-2 w-40 border border-2 rounded-4 justify-content-top border-secondary">

         <ReaderInput imgPath={imgPath} HandleImageChange={HandleImageChange} />
         <ReaderOutput readerResult={readerResult} err={err} />

      </div>

  );

}; //renders ReaderInput & ReaderOutput

export default QrReader;