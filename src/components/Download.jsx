import { saveSvgAsPng } from 'save-svg-as-png'; //package

const Download = ( { imgRef } ) => {
    
    const downloadImg = ( ) => {
        
        saveSvgAsPng(imgRef.current , 'qr-code.png', {scale : 38} );
    
    };//converts svg to png and makes it downloadable for users via saveSvgAsPng package

    return(

        <div className="download-container d d-flex justify-content-center my-4">
            
            <button className='form-control btn btn-lg btn-success mx-3 w-75' onClick={downloadImg}>Download</button>
        
        </div>
    
    );
}; //download button component


export default Download;