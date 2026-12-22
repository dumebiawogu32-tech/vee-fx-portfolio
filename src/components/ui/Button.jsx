import { ArrowUpRight } from 'lucide-react';
import { SmartLink } from './SmartLink';
import './ui.css';

export function Button({ href, children, className = '', ...rest }) {
  return (
    <SmartLink href={href} className={`btn ${className}`} {...rest}>
      <span>{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <ArrowUpRight size={14} strokeWidth={1.75} />
      </span>
    </SmartLink>
  );
}
