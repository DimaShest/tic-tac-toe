export const initialState = {
	field: new Array(9).fill(''),
	currentPlayer: '🞪',
	isGameEnded: false,
	isDraw: false,
};

export const reducer = (state = initialState, { type, payload }) => {
	switch (type) {
		case 'SET_FIELD':
			return {
				...state,
				field: payload,
			};
		case 'CHANGE_CURRENT_PLAYER':
			return {
				...state,
				currentPlayer: state.currentPlayer === '🞪' ? '🞅' : '🞪',
			};
		case 'SET_GAME_ENDED':
			return {
				...state,
				isGameEnded: true,
			};
		case 'SET_DRAW':
			return {
				...state,
				isDraw: true,
			};
		case 'RESTART_GAME': {
			return initialState;
		}

		default:
			return state;
	}
};
