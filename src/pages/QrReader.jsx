import { useEffect,  useRef, useState } from 'react';
import QrScanner from 'qr-scanner';

import ReaderInput from '../components/ReaderInput';
import ReaderOutput from '../components/ReaderOutput';


function QrReader() {

  const [imgPath,setImgPath] = useState('')
  const [readerResult,setReaderResult] = useState('')
  const [err, setErr] = useState('')


  
  const HandleImageChange = async (e) => {
    

    const img = await e.target.files[0]
    setImgPath(img)

    const result = await QrScanner.scanImage(imgPath)
    .then(result => {setReaderResult(result)})
    .catch(err => {setErr(`Error : ${err}. Please Try Again or Select Different File` || "No Qr Code Detected" )})



  }


  


  return (
    <div className="qr-reader-container container d d-flex flex-column m-2 p-2 w-40 border border-1 rounded-4 justify-content-top">
      <ReaderInput imgPath={imgPath} HandleImageChange={HandleImageChange} />
      <ReaderOutput readerResult={readerResult} err={err} />
    </div>
  );
}

export default QrReader;