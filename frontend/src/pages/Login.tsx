import LoginForm from "../features/auth/components/LoginForm";


export default function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-md space-y-6">

        <h1 className="text-3xl font-bold text-center">
          Login
        </h1>

        <LoginForm />

      </div>

    </main>
  );
}