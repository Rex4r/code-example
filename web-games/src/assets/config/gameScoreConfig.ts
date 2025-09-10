const gameConfig = {
  wordle: {
    startScore: 118,
    tryCost: 1,
  },
  pairs: {
    startScore: 160,
    tryCost: 1,
  },
  runner: {
    startScore: 100,
    tryCost: 3,
  },
  melody: {
    startScore: 130,
    tryCost: 1,
  },
};

function getGameConfig(game: 'wordle' | 'pairs' | 'runner' | 'melody') {
  return gameConfig[game];
};

export default getGameConfig;
