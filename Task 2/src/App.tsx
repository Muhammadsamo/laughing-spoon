import RegistrationForm from './components/RegistrationForm';

function App() {
  return (
    <div className="min-h-screen bg-surface-50 flex flex-col items-center justify-center p-4 sm:p-6 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary-50 via-surface-50 to-surface-100">
      
      {/* Dynamic Background accents - purely aesthetic */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-40 -left-40 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <h1 className="mt-6 text-3xl font-extrabold text-surface-900 tracking-tight">DAC Registration Portal</h1>
        </div>

        <RegistrationForm />
      </div>
    </div>
  );
}

export default App;
