const GenerateInput = ( { handleSubmit, setInput, input, inputErr } ) => {
    
    
    return(


        <div className="generate-input-container my-2">
            
            <form  onSubmit={handleSubmit} className="form-control border-0 d d-flex-column d-md-flex gap-3 bg-dark">

                <input onChange={(e) => setInput(e.target.value)} value={input} id="input" placeholder="Enter Url for QR..." className="form-control form-control-lg mb-2 w-100" />
                <input className="btn btn-lg btn-success w-100 h-50" type="submit" value="Generate" />

            </form>
            
                <label htmlFor="input" className="mx-3 text-danger fs-4">{inputErr}</label>

        </div>


    );
}; //html components to get input from user and convert it to qr code (these functions are represented in QrGenerator.jsx)


export default GenerateInput;