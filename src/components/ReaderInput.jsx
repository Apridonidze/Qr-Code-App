const ReaderInput = ( { HandleImageChange } ) => {
    return(

        <div className="reader-input-container d d-flex flex-column bg-dark rounded-2 p-2 py-2">

            <input className="form-control form-control-lg" type="file" onChange={HandleImageChange}/>

        </div>
    
    );
};

export default ReaderInput;