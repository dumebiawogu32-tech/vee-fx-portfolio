import './ui.css';

export function Tag({ children, filled = false, className = '', ...rest }) {
  return (
    <span className={`tag ${filled ? 'tag--filled' : ''} ${className}`} {...rest}>
      {children}
    </span>
  );
}
