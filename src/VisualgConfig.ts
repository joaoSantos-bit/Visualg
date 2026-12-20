interface VisualgColors {
  base: string;
  swapping: string;
  sorted: string;
}

interface VisualgConfig {
  defaultSpeed: number;
  amountOfBars: number;
  maxValue: number;
  minValue: number;
  heightFirstContainer: string;
  colors: VisualgColors;
}

const VISUALG_CONFIG: VisualgConfig = {
  defaultSpeed: 50,
  amountOfBars: 200,
  maxValue: 150,
  minValue: 5,
  heightFirstContainer: '112px',
  colors: {
    base: '#9FA792',
    swapping: '#DFAD43',
    sorted: '#355B4A'
  }
};

export default VISUALG_CONFIG;
