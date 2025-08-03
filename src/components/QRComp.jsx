import { QRCodeSVG } from "qrcode.react";

const QrComp = () => {
    return(
        <div className="qr-container">
            <QRCodeSVG value='empty ' />
        </div>
    );
};


export default QrComp