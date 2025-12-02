import { Component } from 'react';

export class FieldLayout extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { handleMove, field, isGameEnded, isDraw } = this.props;

		return (
			<div className="overflow-hidden mb-2 mx-auto p-1">
				{field.map((element, index) => (
					<button
						className="bg-blue-400 text-white min-h-15 min-w-15
							 hover:bg-blue-600 m-1 cursor-pointer rounded-md text-5xl float-start
							 disabled:bg-blue-500 disabled:cursor-default"
						key={crypto.randomUUID()}
						onClick={() => handleMove(index)}
						disabled={isDraw ? isDraw : isGameEnded && isGameEnded}
					>
						{element}
					</button>
				))}
			</div>
		);
	}
}
