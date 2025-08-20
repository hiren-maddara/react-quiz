import { useQuiz } from "../context/QuizContext";

function FinishScreen() {
	const { points, maxPoints, highscore, restart } = useQuiz();
	const percentage = (points / maxPoints) * 100;

	return (
		<>
			<p className="result">
				You scored <strong>{points}</strong> out of {maxPoints} (
				{Math.ceil(percentage)})%
			</p>
			<p className="highscore">(Highscore: {highscore} points)</p>
			<button className="btn btn-ui" onClick={restart}>
				Restart Quiz
			</button>
		</>
	);
}

export default FinishScreen;
