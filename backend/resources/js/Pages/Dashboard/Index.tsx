import { Head, router } from '@inertiajs/react';

interface Props {
    role: string;
}

export default function Index({ role }: Props) {
    return (
        <>
            <Head title={`${role} Dashboard`} />

            <div className="flex min-h-screen items-center justify-center bg-slate-100">
                <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                    <h1 className="text-2xl font-bold text-blue-900">
                        {role} Dashboard
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Authentication successful.
                    </p>

                    <button
                        onClick={() => router.post('/logout')}
                        className="mt-6 rounded-lg bg-blue-800 px-6 py-2 text-white hover:bg-blue-900"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
}