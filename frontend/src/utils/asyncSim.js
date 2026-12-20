export const simulateAsync = (data, delay = 1000) => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (data === null || data === undefined) {
				reject(new Error('Data invalid!'));
			} else {
				resolve(data);
			}
		}, delay);
	});
};
