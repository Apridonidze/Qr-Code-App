import QrGenerator from "./pages/QrGenerator";
import QrReader from "./pages/QrReader"; //components


const App = () => {
  
  return(
  
  <div className="app-container d d-flex flex-column justify-content-center align-items-center mt-5 w-100">

    <h1 className="fs-1">QR Code App.</h1>

      <div className="pages-container container d d-block  d-xl-flex gap-5 justify-content-between mt-5">
      
        <QrGenerator/>
        <QrReader />
      
      </div>
  
  </div>
  
  );

}; //renders app name and wraps everyting together



export default App;