import { Component } from 'react';
import { connect } from 'react-redux';
import { InformationLayout } from './InformationLayout';

class InformationContainer extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { isDraw, isGameEnded, currentPlayer } = this.props;

		return (
			<InformationLayout
				isDraw={isDraw}
				isGameEnded={isGameEnded}
				currentPlayer={currentPlayer}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	isDraw: state.isDraw,
	isGameEnded: state.isGameEnded,
	currentPlayer: state.currentPlayer,
});

export const Information = connect(mapStateToProps)(InformationContainer);
