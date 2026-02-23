import React from 'react';

export const ControlledOnboardingFlow = ({ children, currentIndex, onNext = () => {}, onFinish}) => {
	const goToNext = stepData => {
		onNext(stepData);
	}

	const childrenArray = React.Children.toArray(children);
	
	if (currentIndex >= childrenArray.length) {
		onFinish();
		return <h1>Done!</h1>;
	}
	
	const currentChild = childrenArray[currentIndex];

	if (React.isValidElement(currentChild)) {
		return React.cloneElement(currentChild, { goToNext });
	}

	return currentChild;
}