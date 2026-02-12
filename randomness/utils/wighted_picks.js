// normalizing down;
const picker = (weights, outcomes) => {
  const totalSum = weights.reduce((acc, ele) => acc + ele);
  const randomValue = random(1);
  let currSum = 0;

  for (let i = 0; i < weights.length; i++) {
    currSum += weights[i];
    if (randomValue < currSum / totalSum) {
      return outcomes[i];
    }
  }
};

// Scaling up
const weightedPicker = (weights, outcomes) => {
  const totalSum = weights.reduce((acc, ele) => acc + ele);
  const randomValue = random(totalSum);
  let currSum = 0;

  for (let i = 0; i < weights.length; i++) {
    currSum += weights[i];
    if (randomValue < currSum) {
      return outcomes[i];
    }
  }
};
