const ReaderOutput = ( { readerResult, err } ) => {
    return(
        <div className="reader-output-container">
            {readerResult}
            <span className="text-danger">{err}</span>
        </div>
    )
}


export default ReaderOutput