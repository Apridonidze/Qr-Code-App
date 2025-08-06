
import { saveSvgAsPng } from 'save-svg-as-png';



const Download = ( { imgRef } ) => {
    const downloadImg = ( ) => {

    saveSvgAsPng(imgRef.current , 'qr-code.png', {scale : 12} )

  }
    return(
        <div className="download-container d d-flex justify-content-center my-4">
            <button className='form-control btn btn-lg btn-success mx-3 w-75' onClick={downloadImg}>Download</button>
        </div>
    )
}


export default Download