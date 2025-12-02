import { Component } from 'react';
import { connect } from 'react-redux';
import { GameLayout } from './GameLayout';
import { RESTART_GAME } from '@actions';

class GameContainer extends Component {
	constructor(props) {
		super(props);
	}

	handleRestart = () => {
		this.props.dispatch(RESTART_GAME);
	};

	render() {
		return <GameLayout handleRestart={this.handleRestart} />;
	}
}

export const Game = connect()(GameContainer);
