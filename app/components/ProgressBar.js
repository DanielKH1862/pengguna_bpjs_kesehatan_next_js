import React from 'react';
import styles from './ProgressBar.module.css';

const ProgressBar = ({ currentStep, steps }) => {
  return (
    <div className={styles.progressBarContainer}>
      <div className={styles.steps}>
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <React.Fragment key={step}>
              <div className={styles.stepItem}>
                <div
                  className={`${styles.stepNumber} ${
                    isActive ? styles.active : ''
                  } ${isCompleted ? styles.completed : ''}`}
                >
                  {isCompleted ? '✔' : stepNumber}
                </div>
                <div className={styles.stepLabel}>{step}</div>
              </div>
              {stepNumber < steps.length && (
                <div
                  className={`${styles.connector} ${
                    isCompleted ? styles.completed : ''
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;
