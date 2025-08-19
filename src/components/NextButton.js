function NextButton({dispatch, answer, index, numQuestions}) {

    if (answer === null) return (
        <button className="btn btn-ui">Select to continue</button>
    )

    if(index < numQuestions - 1) return (
        <button className="btn btn-ui" onClick={()=> dispatch({type: "nextQuestion"})}>Next</button>
    ) 
    else return (
        <button className="btn btn-ui" onClick={()=> dispatch({type: "finish"})}>Finish</button>
    )

}

export default NextButton
