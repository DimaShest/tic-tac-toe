import { GameLayout } from "./GameLayout";
import { store } from "../../store";

export const Game = () => {

	const handleRestart = () => {
		store.dispatch({ type: 'RESTART_GAME' });
	}

	return <GameLayout handleRestart={handleRestart}/>
};
