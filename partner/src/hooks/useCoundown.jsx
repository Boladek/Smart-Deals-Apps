// import { useEffect, useState } from "react";

// const useCountdown = (targetDate) => {
// 	const countDownDate = new Date(targetDate).getTime();

// 	const [countDown, setCountDown] = useState(
// 		countDownDate - new Date().getTime()
// 	);

// 	useEffect(() => {
// 		const interval = setInterval(() => {
// 			setCountDown(countDownDate - new Date().getTime());
// 		}, 1000);

// 		return () => clearInterval(interval);
// 	}, [countDownDate]);

// 	return getReturnValues(countDown);
// };

// const getReturnValues = (countDown) => {
// 	// calculate time left
// 	const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
// 	const hours = Math.floor(
// 		(countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
// 	);
// 	const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
// 	const seconds = Math.floor((countDown % (1000 * 60)) / 1000);

// 	return [days, hours, minutes, seconds];
// };

// // eslint-disable-next-line import/prefer-default-export
// export { useCountdown };

import { useEffect, useState } from "react";

const useCountdown = (targetDate) => {
    const countDownDate = new Date(targetDate).getTime();

    const [countDown, setCountDown] = useState(
        countDownDate - new Date().getTime(),
    );
    const [isTimeUp, setIsTimeUp] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const timeLeft = countDownDate - new Date().getTime();
            setCountDown(timeLeft);

            // Stop the countdown if the time is up
            if (timeLeft <= 0) {
                clearInterval(interval);
                setIsTimeUp(true); // Optionally set a flag to know when time is up
            }
        }, 1000);

        // Cleanup the interval on component unmount
        return () => clearInterval(interval);
    }, [countDownDate]);

    return { ...getReturnValues(countDown), isTimeUp };
};

const getReturnValues = (countDown) => {
    // calculate time left
    const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((countDown % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
};

// eslint-disable-next-line import/prefer-default-export
export { useCountdown };
