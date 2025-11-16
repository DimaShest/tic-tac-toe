import { FieldLayout } from './FieldLayout.jsx';
import { checkDraw, checkWin } from "../../../utils";
import { useStateGame } from "../../../useStateGame";

export const Field = () => {
	const { getState, dispatch } = useStateGame();
	const { field, currentPlayer, isGameEnded, isDraw } = getState();

	const handleMove = (index) => {
		if (field[index] === '') {
			const newField = field.map((item, indexItem) =>
				indexItem === index ? currentPlayer : item);

			dispatch({ type: 'SET_FIELD', payload: newField })

			if (checkWin(newField, currentPlayer)) {
				console.log("checkWin = true")
				dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
			} else if (checkDraw(newField)) {
				console.log("checkDraw = true")
				dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
				dispatch({ type: 'SET_IS_DRAW', payload: true });
			} else {
				console.log("TURN")
				dispatch({
					type: 'SET_CURRENT_PLAYER',
					payload: currentPlayer === 'X' ? '0' : 'X'
				})
			}
		}
	};

	return <FieldLayout handleMove={handleMove}
				field={field} isGameEnded={isGameEnded} isDraw={isDraw}
			/>;
};
