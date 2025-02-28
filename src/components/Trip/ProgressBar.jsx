import React from 'react';
import { Stepper } from 'react-form-stepper';

// documentation is here: https://www.npmjs.com/package/react-form-stepper
const ProgressBar = ({ numSteps, step }) => {
  const stepStyleDTO = {
    activeBgColor: '#1d5d9b',
    completedBgColor: '#1d5d9b',
    inactiveBgColor: '#9f9f9f',
    size: '1.25rem',
    circleFontSize: '0',
    connectorStateColors: true,
  };

  const connectorStyleProps = {
    disabledColor: '#9f9f9f',
    activeColor: '#1d5d9b',
    completedColor: '#1d5d9b',
    size: '0.4rem',
  };

  return (
    <Stepper
      steps={new Array(numSteps).fill({ label: '' })}
      activeStep={step}
      className="trip-progress"
      styleConfig={stepStyleDTO}
      connectorStateColors
      connectorStyleConfig={connectorStyleProps}
    />
  );
};

export default ProgressBar;
