import styles from './Field.module.css'

export const FieldLayout = ({ handleMove, field, isGameEnded, isDraw }) => (
	<div className={styles.field}>
		{field.map((element, index) => (
			<button className={styles.fieldButton}
				key={crypto.randomUUID()}
				onClick={() => handleMove(index)}
				disabled={isDraw ? isDraw : isGameEnded && isGameEnded}
			>
				{element}
			</button>
		))}
	</div>
);

