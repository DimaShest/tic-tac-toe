import { Component } from 'react';
import { Information } from './Information/Information';
import { Field } from './Field/Field';

export class GameLayout extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className="w-screen h-screen bg-gray-800 p-5">
				<div className=" text-center text-4xl text-blue-400 mb-5">
					Крестики-нолики
				</div>
				<div className="w-60 p-3 mx-auto rounded-md border-blue-400 border">
					<Information />
					<Field />
					<button
						className="bg-blue-400 text-white text-2xl cursor-pointer
							block mx-auto p-3 border-none rounded-md
							hover:bg-blue-500"
						onClick={this.props.handleRestart}
					>
						Начать заново
					</button>
				</div>
			</div>
		);
	}
}
