import { FaTools } from 'react-icons/fa';

const Loading = () => {
  return (
    <div className="loading-container">
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <div className="loading-spinner-lg"></div>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '2rem',
            color: 'var(--secondary)'
          }}>
            <FaTools />
          </div>
        </div>
        <p style={{ marginTop: '1.5rem', color: 'var(--gray-600)', fontWeight: 500 }}>Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
