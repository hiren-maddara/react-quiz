import { useQuiz } from "../context/QuizContext";

function NextButton() {
	const { answer, index, questions, onNextQuestion, onFinish } = useQuiz();
	const numQuestions = questions.length;

	if (answer === null)
		return <button className="btn btn-ui">Select to continue</button>;

	if (index < numQuestions - 1)
		return (
			<button className="btn btn-ui" onClick={onNextQuestion}>
				Next
			</button>
		);
	else
		return (
			<button className="btn btn-ui" onClick={onFinish}>
				Finish
			</button>
		);
}

export default NextButton;
