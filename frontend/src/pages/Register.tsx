import RegisterForm from "../features/auth/components/RegisterForm";


export default function Register() {
  return (
    <main className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-md space-y-6">

        <h1 className="text-3xl font-bold text-center">
          Create Account
        </h1>

        <RegisterForm />

      </div>

    </main>
  );
}