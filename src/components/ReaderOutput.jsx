const ReaderOutput = ( { readerResult, err } ) => {

    

    return(
        <div className="reader-output-container d d-flex flex-column p-2 fs-2">
            {!readerResult ? <span className="text-danger">{err}</span> : <span >Decoded Qr Code : <a href={readerResult}>{readerResult}</a></span>}
        </div>
    )
}


export default ReaderOutput