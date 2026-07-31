import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import cn from '../../utils/cn';

const Select = forwardRef(function Select({
  label, name, error, touched, options = [],
  placeholder, className, containerClassName, ...props
}, ref) {
  const hasError = touched && error;

  return (
    <div className={cn('relative', containerClassName)}>
      {label && (
        <label htmlFor={name} className="block text-sm font-bold text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={name}
          name={name}
          className={cn(
            'w-full px-5 py-4 rounded-xl border transition-all outline-none appearance-none cursor-pointer',
            'focus:ring-2 focus:ring-brand-mint focus:bg-white',
            hasError
              ? 'border-red-300 bg-red-50 text-red-900'
              : 'bg-gray-50 border-gray-200 text-gray-900',
            className
          )}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={hasError ? `${name}-error` : undefined}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
      </div>
      {hasError && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Select;
