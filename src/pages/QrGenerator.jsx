import QRCode from "react-qr-code";
import GenerateInput from "../components/GenerateInput";

const QrComp = ( { qrValue,imgRef,setInput,input,handleSubmit } ) => {

    return(
        <div className="qr-container">
            <GenerateInput setInput={setInput} input={input} handleSubmit={handleSubmit}/>
            <QRCode value={qrValue} ref={imgRef} />
        </div>
    );
};


export default QrComp