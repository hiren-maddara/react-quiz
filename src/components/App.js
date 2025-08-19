import { useEffect, useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Question from "./Question";
import NextButton from "./NextButton";
import Progress from "./Progress";
import FinishScreen from "./FinishScreen";
import Timer from "./Timer";
import Footer from "./Footer";

const initialstate = {
	questions: [],
	status: "loading", //loading, error, ready, active, finished
	index: 0,
	answer: null,
	points: 0,
	highscore: 0,
	secsRemaining: null,
};

const secPerQuestion = 30;

function reducer(state, action) {
	switch (action.type) {
		case "dataReceived":
			return {
				...state,
				questions: action.payload,
				status: "ready",
			};

		case "dataFailed":
			return {
				...state,
				status: "error",
			};

		case "start":
			return {
				...state,
				status: "active",
				secsRemaining: state.questions.length * secPerQuestion,
			};

		case "restart":
			return {
				...initialstate,
				questions: state.questions,
				status: "ready",
			};

		case "newAnswer":
			const question = state.questions.at(state.index);

			return {
				...state,
				answer: action.payload,
				points:
					action.payload === question.correctOption
						? state.points + question.points
						: state.points,
			};

		case "nextQuestion":
			return {
				...state,
				index: state.index + 1,
				answer: null,
			};

		case "finish":
			return {
				...state,
				status: "finished",
				highscore:
					state.points > state.highscore ? state.points : state.highscore,
			};

		case "tick":
			return {
				...state,
				secsRemaining: state.secsRemaining - 1,
				status: state.secsRemaining === 0 ? "finished" : state.status,
			};

		case "apiData":
			return {
				...initialstate,
				questions2: action.payload,
				status: "ready",
			};

		default:
			throw new Error("Action unknown");
	}
}

export default function App() {
	const [
		{ questions, status, index, answer, points, highscore, secsRemaining },
		dispatch,
	] = useReducer(reducer, initialstate);
	const numQuestions = questions.length;
	const maxPoints = questions.reduce((prev, curr) => prev + curr.points, 0);

	useEffect(function () {
		fetch("./questions.json")
			.then((res) => res.json())
			.then((data) =>
				dispatch({ type: "dataReceived", payload: data.questions })
			)
			.catch((e) => dispatch({ type: "dataFailed" }));
	}, []);

	return (
		<div className="app">
			<Header />

			<Main>
				{status === "loading" && <Loader />}
				{status === "error" && <Error />}
				{status === "ready" && (
					<StartScreen
						numQuestions={numQuestions}
						dispatch={dispatch}
					/>
				)}

				{status === "active" && (
					<>
						<Progress
							index={index}
							numQuestions={numQuestions}
							points={points}
							maxPoints={maxPoints}
							answer={answer}
						/>
						<Question
							question={questions[index]}
							dispatch={dispatch}
							answer={answer}
						/>
						<NextButton
							dispatch={dispatch}
							answer={answer}
							index={index}
							numQuestions={numQuestions}
						/>
						<Footer>
							{console.log(secsRemaining)}
							<Timer
								secsRemaining={secsRemaining}
								dispatch={dispatch}
							/>
						</Footer>
					</>
				)}

				{status === "finished" && (
					<FinishScreen
						points={points}
						maxPoints={maxPoints}
						highscore={highscore}
						dispatch={dispatch}
					/>
				)}
			</Main>
		</div>
	);
}
