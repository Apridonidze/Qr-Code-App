import { useEffect,  useRef, useState } from 'react';
import QrScanner from 'qr-scanner';

import ReaderInput from '../components/ReaderInput';
import ReaderOutput from '../components/ReaderOutput';


function QrReader() {

  const [imgPath,setImgPath] = useState('')
  const [readerResult,setReaderResult] = useState('')



  
  const HandleImageChange = async (e) => {
    
    setImgPath(e.target.files[0])

    const result = await QrScanner.scanImage(imgPath)
    setReaderResult(result)

  }

  


  return (
    <div className="qr-reader-container">
      <ReaderInput imgPath={imgPath} HandleImageChange={HandleImageChange} />
      <ReaderOutput readerResult={readerResult} />
    </div>
  );
}

export default QrReader;