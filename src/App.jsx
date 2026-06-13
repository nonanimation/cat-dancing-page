import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/global.css';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation();

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">🐱 Dancing Cat</h1>
        <p className="subtitle">클릭해서 고양이를 춤추게 하세요!</p>
      </header>

      <main className="main" onClick={toggle}>
        <DancingCat isPlaying={isPlaying} speed={speed} />
      </main>

      <footer className="footer">
        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />
      </footer>
    </div>
  );
}
