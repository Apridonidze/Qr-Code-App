const ReaderInput = ( { HandleImageChange } ) => {
    return(
        <div className="reader-input-container">
            <input type="file" onChange={HandleImageChange}/>
        </div>
    );
};

export default ReaderInput