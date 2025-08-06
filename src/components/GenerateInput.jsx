const GenerateInput = ( { handleSubmit, setInput, input, inputErr } ) => {
    return(


        <div className="generate-input-container my-2">

            <form  onSubmit={handleSubmit} className="form-control border-0 d d-flex ">

                <input onChange={(e) => setInput(e.target.value)} value={input} id="input" placeholder="Enter Url for QR..." className="form-control form-control-lg" />
               
                <input className="form-control w-25 btn btn-success fs-5" type="submit" value="Generate" />

            </form>
             <label htmlFor="input" className="mx-3 text-danger">{inputErr}</label>

        </div>


    );
};


export default GenerateInput;