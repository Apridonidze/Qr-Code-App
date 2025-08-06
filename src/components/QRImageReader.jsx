import { useEffect } from 'react';
import QrcodeDecoder from 'qrcode-decoder';
import img from '../assets/img.png'

function QRImageReader() {

  useEffect(() => {

    var qr = new QrcodeDecoder();

  qr.decodeFromImage(img).then((res) => {
  console.log(res);
});

  },[])

  return (
    <div className="qr-reader-container">
      
    </div>
  );
}

export default QRImageReader;