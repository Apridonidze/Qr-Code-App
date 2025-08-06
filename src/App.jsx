import QrGenerator from "./pages/QrGenerator";
import QrReader from "./pages/QrReader";


const App = () => {


  return(
    <div className="app-container d d-flex flex-column justify-content-center align-items-center mt-5">
      <h1>QR Code App.</h1>

      <div className="pages-container container d d-flex justify-content-between align-items-top border border-2 mt-5">
        
      <QrGenerator/>
      <QrReader />
      </div>

    </div>
  );
};



export default App;