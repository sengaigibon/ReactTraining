// import { useState } from "react";
// import './App.css'
// import { UncontrolledForm } from './UncontrolledForm'
// import { ControlledForm } from './ControlledForm'
// import { ControlledModal } from './ControlledModal'

// function App() {
//   const [showModal, setShowModal] = useState(false);

//   return (
//     <>
//       <ControlledModal shouldShow={showModal} onRequestClose={() => setShowModal(false)}>
//         <ControlledForm 
//           nameProp='Javier' 
//           ageProp={38} 
//           hairColorProp='Black' 
//         />
//       </ControlledModal>
//       <button onClick={() => setShowModal(true)}>Show Modal</button>
//     </>
//   )
// }

// export default App

import { ControlledOnboardingFlow } from './ControlledOnboardingFlow';
import React, { useState } from 'react';

const StepOne = ({ goToNext }) => (
	<>
	<h1>Step 1</h1>
	<button onClick={() => goToNext({ name: 'John Doe' })}>Next</button>
	</>
);

const StepTwo = ({ goToNext }) => (
	<>
	<h1>Step 2</h1>
	<button onClick={() => goToNext({ age: 45 })}>Next</button>
	</>
);

const StepThree = ({ goToNext }) => (
	<>
	<h1>Congrats! You won the prize!!</h1>
	<button onClick={() => goToNext({ hairColor: 'brown' })}>Next</button>
	</>
);

const StepFour = ({ goToNext }) => (
	<>
	<h1>Step 4</h1>
	<button onClick={() => goToNext({ hairColor: 'brown' })}>Next</button>
	</>
);

function App() {
  const [onboardingData, setOnboardingData] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const onNext = stepData => {
		const nextIndex = currentIndex + 1;

		const updatedData = {
			...onboardingData,
			...stepData,
		};

    setOnboardingData(updatedData);
    setCurrentIndex(nextIndex);
    console.log(updatedData);
	}

  const onFinish = () => {
    alert('Onboarding complete!');
  }

	return (
		<ControlledOnboardingFlow 
      currentIndex={currentIndex}
      onNext={onNext}
      onFinish={onFinish}
    >
			<StepOne />
			<StepTwo />
      {onboardingData.age >= 50 && <StepThree />}
      <StepFour />
		</ControlledOnboardingFlow>
	);
}

export default App;