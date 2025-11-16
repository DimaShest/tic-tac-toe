import { Field } from './Field/Field'
import { Information } from './Information/Information';
import styles from './Game.module.css';

export const GameLayout = ({ handleRestart }) => (
	<div className={styles.Game}>
		<Information />
		<Field	/>
		<button className={styles.restartButton} onClick={handleRestart}>
			Начать заново
		</button>
	</div>
)

