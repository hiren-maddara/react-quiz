import { useQuiz } from "../context/QuizContext";

function Progress() {
	const { index, points, answer, questions } = useQuiz();
	const numQuestions = questions.length;
	const maxPoints = questions.reduce((prev, curr) => prev + curr.points, 0);

	return (
		<header className="progress">
			<progress max={numQuestions} value={index + Number(answer !== null)} />

			<p>
				Question <strong>{index + 1}</strong> / {numQuestions}
			</p>
			<p>
				<strong>{points}</strong> / {maxPoints} points
			</p>
		</header>
	);
}

export default Progress;
