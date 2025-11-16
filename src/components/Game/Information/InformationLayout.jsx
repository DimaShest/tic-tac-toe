export const InformationLayout = ({ isDraw, isGameEnded, currentPlayer }) => (
	<label>
		{isDraw ? 'Ничья'
		: isGameEnded ? `Победа: ${currentPlayer}` : `Ходит: ${currentPlayer}`}
	</label>
)




