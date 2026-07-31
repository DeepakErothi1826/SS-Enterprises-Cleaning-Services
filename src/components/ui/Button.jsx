import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import cn from '../../utils/cn';

const variants = {
  primary: 'bg-brand-gold text-brand-blue-dark font-bold hover:bg-yellow-400 hover:shadow-lg active:scale-[0.97]',
  secondary: 'bg-brand-blue text-white font-bold hover:bg-brand-blue-dark hover:shadow-lg active:scale-[0.97]',
  outline: 'bg-transparent text-brand-blue border-2 border-brand-blue font-bold hover:bg-brand-blue hover:text-white active:scale-[0.97]',
  ghost: 'bg-transparent text-brand-blue-dark font-semibold hover:bg-gray-100 active:scale-[0.97]',
  white: 'bg-white text-brand-blue font-bold hover:bg-gray-100 active:scale-[0.97]',
  cta: 'bg-brand-gold text-brand-blue-dark font-black hover:bg-yellow-400 hover:shadow-xl active:scale-[0.97]',
};

const sizes = {
  sm: 'py-2 px-5 text-sm',
  md: 'py-3 px-8 text-base',
  lg: 'py-4 px-10 text-lg',
};

const Button = forwardRef(function Button({
  children, variant = 'primary', size = 'md',
  className, to, href, disabled, loading, type = 'button',
  leftIcon, rightIcon, ...props
}, ref) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} ref={ref} {...props}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {loading ? <Spinner /> : children}
        {rightIcon && !loading && <span className="shrink-0">{rightIcon}</span>}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} ref={ref} target="_blank" rel="noopener noreferrer" {...props}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {loading ? <Spinner /> : children}
        {rightIcon && !loading && <span className="shrink-0">{rightIcon}</span>}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      ref={ref}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {loading ? <Spinner /> : children}
      {rightIcon && !loading && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
});

function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export default Button;
