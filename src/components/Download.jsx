
import { saveSvgAsPng } from 'save-svg-as-png';



const Download = ( { imgRef } ) => {
    const downloadImg = ( ) => {

    saveSvgAsPng(imgRef.current , 'qr-code.png', {scale : 12} )

  }
    return(
        <div className="download-container">
            <button onClick={downloadImg}>Download</button>
        </div>
    )
}


export default Download