import { useEffect } from "react"
import { useQuiz } from "../context/QuizContext";

function Timer() {
	const { secsRemaining, tick } = useQuiz();
	const mins = Math.floor(secsRemaining / 60);
	const secs = secsRemaining % 60;

	useEffect(
		function () {
			const id = setInterval(function () {
				tick();
			}, 1000);

			return () => clearInterval(id);
		},
		[tick]
	);

	return (
		<div className="timer">
			{mins < 10 && "0"}
			{mins}:{secs < 10 && "0"}
			{secs}
		</div>
	);
}

export default Timer
