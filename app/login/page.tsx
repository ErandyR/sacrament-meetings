import LoginForm from "@/components/login-form";


export default function LoginPage() {
    return (
        <main className="mx-auto max-w-md px-6 py-16">
            <h1 className="mb-3 text-3xl font-bold">Bishopric Login</h1>
            <p className="mb-8 text-gray-600">
                Sign in to manage sacrament meeting schedules.
            </p>
            <LoginForm />
        </main>
    );
}
