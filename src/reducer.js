export const initialState = {
	field: new Array(9).fill(''),
	currentPlayer: 'X',
	isGameEnded: false,
	isDraw: false,
};

export const reducer = (state = initialState, { type, payload }) => {
	// console.log(`state: ${state} \n type: ${type} \n payload: ${payload}`);
	// console.log(state);
	switch (type) {
		case 'SET_FIELD':
			return {
				...state,
				field: payload,
			};
		case 'SET_CURRENT_PLAYER':
			return {
				...state,
				currentPlayer: payload,
			};
		case 'SET_IS_GAME_ENDED':
			return {
				...state,
				isGameEnded: payload,
			};
		case 'SET_IS_DRAW':
			return {
				...state,
				isDraw: payload,
			};
		case 'RESTART_GAME': {
			console.log(state);
			return initialState;
		}

		default:
			return state;
	}
};
