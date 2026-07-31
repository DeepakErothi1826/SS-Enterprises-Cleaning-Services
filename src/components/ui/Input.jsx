import { forwardRef } from 'react';
import cn from '../../utils/cn';

const Input = forwardRef(function Input({
  label, name, error, touched, type = 'text',
  className, containerClassName, ...props
}, ref) {
  const hasError = touched && error;

  return (
    <div className={cn('', containerClassName)}>
      {label && (
        <label htmlFor={name} className="block text-sm font-bold text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        id={name}
        name={name}
        className={cn(
          'w-full px-5 py-4 rounded-xl border transition-all outline-none',
          'focus:ring-2 focus:ring-brand-mint focus:bg-white',
          hasError
            ? 'border-red-300 bg-red-50 text-red-900'
            : 'bg-gray-50 border-gray-200 text-gray-900',
          className
        )}
        aria-invalid={hasError ? 'true' : undefined}
        aria-describedby={hasError ? `${name}-error` : undefined}
        {...props}
      />
      {hasError && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
