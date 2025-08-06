const GenerateInput = ( { handleSubmit, setInput, input } ) => {
    return(


        <div className="generate-input-container">

            <form  onSubmit={handleSubmit}>

                <input onChange={(e) => setInput(e.target.value)} value={input} placeholder="Enter Url for QR..."/>
                <input type="submit" value="Generate" />

            </form>

        </div>


    );
};


export default GenerateInput;