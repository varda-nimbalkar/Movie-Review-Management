/**
 * Card Component
 * TODO: Implement reusable card container component
 */
const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-white shadow rounded-lg p-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
