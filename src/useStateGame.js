import { useState, useEffect } from 'react';
import { store } from './store';

export const useStateGame = () => {
	const [state, setState] = useState(store.getState());

	useEffect(() => {
		const unsubscribe = store.subscribe(() => setState(store.getState()));
		return unsubscribe;
	}, []);

	const getState = () => state;

	const dispatch = (action) => {
		store.dispatch(action);
	};

	return {
		getState,
		dispatch,
	};
};
