import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, CheckCircle2, User, Mail, Phone, Lock } from 'lucide-react';
import InputField from './InputField';

// Validation schema using Zod
const registrationSchema = z.object({
  fullName: z.string().min(1, { message: "Full name is required" }),
  email: z.string().min(1, { message: "Email is required" }).email({ message: "Invalid email format" }),
  phone: z.string().min(1, { message: "Phone number is required" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function RegistrationForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting, isDirty },
    reset
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onBlur', // Validate on blur as requested
  });

  const onSubmit = async (data: RegistrationFormData) => {
    // Simulate API call
    console.log("Submitting formData:", data);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSuccess(true);
    reset(); // Clear the form
    // Let the success message hang for a bit then we can optionally fade it out, or keep it.
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-surface-900/5 overflow-hidden border border-gray-100">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-surface-900 tracking-tight">Create an Account</h2>
          <p className="text-sm text-gray-500 mt-2">Join us today! Please fill in your details.</p>
        </div>

        {isSuccess && (
          <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex items-start animate-in zoom-in fade-in duration-300">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 mr-3 shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-green-800">Registration Successful</h3>
              <p className="text-sm text-green-700 mt-1">Your account has been created successfully!</p>
            </div>
            <button 
              onClick={() => setIsSuccess(false)}
              className="ml-auto text-green-600 hover:text-green-800"
            >
              &times;
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          
          <InputField
            label="Full Name"
            type="text"
            placeholder="John Doe"
            registration={register('fullName')}
            error={errors.fullName}
            icon={<User className="w-5 h-5" />}
          />

          <InputField
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            registration={register('email')}
            error={errors.email}
            icon={<Mail className="w-5 h-5" />}
          />

          <InputField
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
            registration={register('phone')}
            error={errors.phone}
            icon={<Phone className="w-5 h-5" />}
          />

          <InputField
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            registration={register('password')}
            error={errors.password}
            icon={<Lock className="w-5 h-5" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="focus:outline-none hover:text-surface-800 transition-colors p-1"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
          />

          <button
            type="submit"
            disabled={isSubmitting || (isDirty && !isValid)}
            className={`
              w-full mt-6 py-3 px-4 rounded-lg font-medium text-white shadow-sm transition-all duration-300
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              flex items-center justify-center space-x-2
              ${isSubmitting || (isDirty && !isValid)
                ? 'bg-gray-300 cursor-not-allowed text-gray-500 shadow-none'
                : 'bg-primary-600 hover:bg-primary-700 hover:shadow-md active:transform active:scale-[0.98]'
              }
            `}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Creating account...</span>
              </>
            ) : (
              <span>Sign Up</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
