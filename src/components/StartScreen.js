import { useQuiz } from "../context/QuizContext";

function StartScreen() {
	const { startQuiz, questions } = useQuiz();
	const numQuestions = questions.length;

	return (
		<div className="start">
			<h2>Welcome to the React Quiz</h2>
			<h3>{numQuestions} questions to test your react mastery</h3>
			<button className="btn btn-ui" onClick={startQuiz}>
				Let's Start
			</button>
		</div>
	);
}

export default StartScreen;
