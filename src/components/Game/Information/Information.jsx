import { InformationLayout } from './InformationLayout';
import { useStateGame } from '../../../useStateGame';

export const Information = () => {
	const { getState } = useStateGame();
	const { isDraw, isGameEnded, currentPlayer } = getState();

	return <InformationLayout
				isDraw={isDraw} isGameEnded={isGameEnded} currentPlayer={currentPlayer}
			/>
};

