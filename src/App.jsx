

import ReactDOM from 'react-dom';
import {QRCodeCanvas} from 'qrcode.react';



const App = () => {
  return(
    <div className="app-container">
<QRCodeCanvas value="https://youtube.com" />,
      
    </div>
  );
};



export default App