/**
 * Button Component
 * TODO: Implement reusable button component with variants
 */
const Button = ({ children, ...props }) => {
  return (
    <button {...props}>
      {children}
    </button>
  );
};

export default Button;
