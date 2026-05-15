import { FaExclamationCircle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

const Message = ({ type = 'error', children }) => {
  const icons = {
    error: <FaExclamationCircle size={20} />,
    success: <FaCheckCircle size={20} />,
    info: <FaInfoCircle size={20} />
  };

  return (
    <div className={`message ${type}`}>
      {icons[type]}
      <span>{children}</span>
    </div>
  );
};

export default Message;
