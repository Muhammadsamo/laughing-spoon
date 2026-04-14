import { forwardRef } from 'react';
import type { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import { AlertCircle } from 'lucide-react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, registration, icon, rightIcon, className, ...rest }, ref) => {
    return (
      <div className="flex flex-col space-y-1.5 w-full">
        <label className="text-sm font-medium text-surface-800">
          {label}
        </label>
        
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {icon}
            </div>
          )}
          
          <input
            {...registration}
            {...rest}
            ref={(e) => {
              registration.ref(e);
              if (typeof ref === 'function') {
                ref(e);
              } else if (ref) {
                ref.current = e;
              }
            }}
            className={`
              w-full px-4 py-2.5 rounded-lg border bg-white
              text-surface-900 placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200
              ${icon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${error 
                ? 'border-error-500 focus:ring-error-500 focus:border-error-500 bg-error-50/50' 
                : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500 hover:border-gray-300'
              }
              ${className || ''}
            `}
          />
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {rightIcon}
            </div>
          )}
        </div>
        
        <div className="h-5 overflow-hidden transition-all duration-300 flex items-center">
          {error && (
             <p className="text-sm text-error-600 flex items-center animate-in slide-in-from-top-1 fade-in">
                <AlertCircle className="w-4 h-4 mr-1 inline" />
                {error.message}
             </p>
          )}
        </div>
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;
