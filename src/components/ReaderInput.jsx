const ReaderInput = ( { HandleImageChange } ) => {
    return(

        <div className="reader-input-container d d-flex flex-column  p-2">

            <input className="form-control form-control-lg" type="file" onChange={HandleImageChange}/>

        </div>
    
    );
};

export default ReaderInput;