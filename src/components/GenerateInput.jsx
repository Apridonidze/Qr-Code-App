const GenerateInput = ( { handleSubmit, setInput, input, inputErr } ) => {
    return(


        <div className="generate-input-container my-2">

            <form  onSubmit={handleSubmit}>

                <input onChange={(e) => setInput(e.target.value)} value={input} id="input" placeholder="Enter Url for QR..."/>
               
                <input type="submit" value="Generate" />

            </form>
             <label htmlFor="input">{inputErr}</label>

        </div>


    );
};


export default GenerateInput;