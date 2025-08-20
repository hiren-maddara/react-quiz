import { createContext, useContext, useReducer } from "react";

const QuizContext = createContext();

const initialState = {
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
				...initialState,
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
				...initialState,
				questions2: action.payload,
				status: "ready",
			};

		default:
			throw new Error("Action unknown");
	}
}

function QuizProvider({ children }) {
	const [
		{ questions, status, index, answer, points, highscore, secsRemaining },
		dispatch,
	] = useReducer(reducer, initialState);

	function setFetchData(data) {
		dispatch({ type: "dataReceived", payload: data });
	}

	function setFetchError() {
		dispatch({ type: "dataFailed" });
	}

	function startQuiz() {
		dispatch({ type: "start" });
	}

	function onNewAnswer(index) {
		dispatch({
			type: "newAnswer",
			payload: index,
		});
	}

	function onNextQuestion() {
		dispatch({ type: "nextQuestion" });
	}

	function onFinish() {
		dispatch({ type: "finish" });
	}

	function tick() {
		dispatch({ type: "tick" });
	}

	function restart() {
		dispatch({ type: "restart" });
	}

	const numQuestions = questions.length;
	const maxPoints = questions.reduce((prev, curr) => prev + curr.points, 0);

	return (
		<QuizContext.Provider
			value={{
				questions,
				status,
				index,
				answer,
				points,
				highscore,
				secsRemaining,
				numQuestions,
				maxPoints,
				setFetchData,
				setFetchError,
				startQuiz,
				onNewAnswer,
				onNextQuestion,
				onFinish,
				tick,
				restart,
			}}
		>
			{children}
		</QuizContext.Provider>
	);
}

function useQuiz() {
	const context = useContext(QuizContext);
	if (context === undefined)
		throw new Error("QuizContext used outside it's provider");

	return context;
}

export { QuizProvider, useQuiz };
