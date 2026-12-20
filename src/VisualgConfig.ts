interface VisualgColors {
  base: string;
  swapping: string;
  sorted: string;
}

interface VisualgConfig {
  animationDelay: number;
  amountOfBars: number;
  maxValue: number;
  minValue: number;
  heightFirstContainer: string;
  colors: VisualgColors;
}

const VISUALG_CONFIG: VisualgConfig = {
  animationDelay: 5,
  amountOfBars: 200,
  maxValue: 150,
  minValue: 5,
  heightFirstContainer: '100px',
  colors: {
    base: '#DBD4D3',
    swapping: '#757780',
    sorted: '#387780'
  }
};

export default VISUALG_CONFIG;
