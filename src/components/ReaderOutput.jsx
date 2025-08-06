const ReaderOutput = ( { readerResult, err } ) => {
    return(
        <div className="reader-output-container">
            {readerResult}
            {err}
        </div>
    )
}


export default ReaderOutput