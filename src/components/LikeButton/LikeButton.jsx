import './LikeButton.css';

function LikeButton({ isLiked = false, onClick }) {
  return (
    <button 
      className={`like-button ${isLiked ? 'like-button--active' : ''}`} 
      onClick={onClick}
      aria-label={isLiked ? 'Quitar de favoritos' : 'Añadir a favoritos'}
    >
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        className="like-button__icon"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
        />
      </svg>
    </button>
  );
}

export default LikeButton;