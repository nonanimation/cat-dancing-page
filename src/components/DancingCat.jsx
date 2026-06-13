import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, speed }) {
  const duration = `${2 / speed}s`;

  return (
    <div className="cat-stage">
      <div
        className={`cat-wrapper ${isPlaying ? 'dancing' : 'paused'}`}
        style={{ '--dance-duration': duration }}
      >
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
      </div>
      <div className={`shadow ${isPlaying ? 'shadow-animate' : ''}`} style={{ '--dance-duration': duration }} />
    </div>
  );
}
