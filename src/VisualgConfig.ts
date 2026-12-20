interface VisualgColors {
  base: string;
  swapping: string;
  sorted: string;
}

interface VisualgConfig {
  defaultSpeed: number;
  defaultDensity: number;
  minDensity: number;
  maxDensity: number;
  amountOfBars: number;
  maxValue: number;
  minValue: number;
  heightFirstContainer: string;
  colors: VisualgColors;
}

const VISUALG_CONFIG: VisualgConfig = {
  defaultSpeed: 50,
  defaultDensity: 70,
  minDensity: 10,
  maxDensity: 70,
  amountOfBars: 70,
  maxValue: 99,
  minValue: 5,
  heightFirstContainer: '112px',
  colors: {
    base: '#9FA792',
    swapping: '#DFAD43',
    sorted: '#355B4A'
  }
};

export default VISUALG_CONFIG;
