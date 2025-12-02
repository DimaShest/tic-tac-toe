import { Component } from 'react';
import { connect } from 'react-redux';
import { FieldLayout } from './FieldLayout';
import { CHANGE_CURRENT_PLAYER, SET_DRAW, SET_GAME_ENDED, setField } from '@actions';
import { checkDraw, checkWin } from '@utils';

class FieldContainer extends Component {
	constructor(props) {
		super(props);
	}

	handleMove = (index) => {
		const { field, currentPlayer, dispatch } = this.props;

		if (field[index] === '') {
			const newField = field.map((item, indexItem) =>
				indexItem === index ? currentPlayer : item,
			);

			dispatch(setField(newField));

			if (checkWin(newField, currentPlayer)) {
				dispatch(SET_GAME_ENDED);
			} else if (checkDraw(newField)) {
				dispatch(SET_GAME_ENDED);
				dispatch(SET_DRAW);
			} else {
				dispatch(CHANGE_CURRENT_PLAYER);
			}
		}
	};

	render() {
		const { field, isGameEnded, isDraw } = this.props;

		return (
			<FieldLayout
				handleMove={this.handleMove}
				field={field}
				isGameEnded={isGameEnded}
				isDraw={isDraw}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	field: state.field,
	currentPlayer: state.currentPlayer,
	isGameEnded: state.isGameEnded,
	isDraw: state.isDraw,
});

export const Field = connect(mapStateToProps)(FieldContainer);
