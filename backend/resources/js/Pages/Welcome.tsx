
export default function Welcome() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <h1 className="text-3xl font-bold text-slate-800">
                    University Portal
                </h1>

                <p className="mt-3 text-slate-500">
                    Laravel + React + Inertia.js
                </p>

                <div className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                    Inertia integration successful!
                </div>
            </div>
        </div>
    );
}
