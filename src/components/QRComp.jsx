import QRCode from "react-qr-code";

const QrComp = ( { qrValue,imgRef } ) => {

    return(
        <div className="qr-container">
            <QRCode value={qrValue} ref={imgRef} />
        </div>
    );
};


export default QrComp