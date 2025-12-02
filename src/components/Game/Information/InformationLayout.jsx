import { Component } from 'react';
export class InformationLayout extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { isDraw, isGameEnded, currentPlayer } = this.props;

		return (
			<div className="mx-auto mb-2 block text-center">
				<label className="text-blue-400 text-3xl">
					{isDraw ? 'Ничья' : isGameEnded ? `Победа: ` : `Ходит: `}
					{!isDraw && <span className="text-white">{currentPlayer}</span>}
				</label>
			</div>
		);
	}
}
