import { FieldLayout } from './FieldLayout.jsx';
import { checkDraw, checkWin } from "../../../utils";
import { useSelector, useDispatch } from 'react-redux';
import { CHANGE_CURRENT_PLAYER, SET_DRAW, SET_GAME_ENDED, setField } from '../../../actions';

export const Field = () => {
	const { field, currentPlayer, isGameEnded, isDraw } = useSelector((state) => state);
	const dispatch = useDispatch();

	const handleMove = (index) => {
		if (field[index] === '') {
			const newField = field.map((item, indexItem) =>
				indexItem === index ? currentPlayer : item);

			dispatch(setField(newField));

			if (checkWin(newField, currentPlayer)) {
				dispatch(SET_GAME_ENDED);
			} else if (checkDraw(newField)) {
				dispatch(SET_GAME_ENDED);
				dispatch(SET_DRAW);
			} else {
				dispatch(CHANGE_CURRENT_PLAYER)
			}
		}
	};

	return <FieldLayout handleMove={handleMove}
				field={field} isGameEnded={isGameEnded} isDraw={isDraw}
			/>;
};
