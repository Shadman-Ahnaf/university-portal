import { FormEvent, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import {
    ArrowRight,
    Eye,
    EyeOff,
    GraduationCap,
    LockKeyhole,
    Mail,
    ShieldCheck,
} from "lucide-react";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post("/login");
    }

    return (
        <>
            <Head title="Sign In | ARK University" />

            <main className="min-h-screen bg-[#f4f7fc] lg:grid lg:grid-cols-2">
                {/* Left branding panel */}
                <section className="relative isolate flex min-h-[280px] flex-col justify-between overflow-hidden bg-[#102b4e] px-7 py-8 text-white sm:px-12 sm:py-10 lg:min-h-screen lg:px-16 lg:py-14">
                    <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

                    <div className="ark-fade-up">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#102b4e] shadow-lg">
                                <GraduationCap size={29} strokeWidth={2.2} />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-wide sm:text-2xl">
                                    ARK University
                                </h1>
                                <p className="text-xs tracking-[0.2em] text-blue-200">
                                    LEARN · LEAD · INSPIRE
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="ark-fade-up ark-delay-1 relative z-10 my-10 max-w-xl lg:my-0">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            YOUR FUTURE STARTS HERE
                        </div>

                        <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                            Knowledge opens
                            <span className="mt-2 block text-blue-300">
                                new possibilities.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-md text-sm leading-7 text-blue-100/75 sm:text-base">
                            Welcome to your university digital campus. Access
                            academic information, manage your studies, and stay
                            connected with your university community.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-6 text-sm text-blue-100/80">
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={18} className="text-blue-300" />
                                Secure Access
                            </div>
                            <div className="flex items-center gap-2">
                                <GraduationCap size={19} className="text-blue-300" />
                                Academic Portal
                            </div>
                        </div>
                    </div>

                    <div className="hidden text-xs text-blue-200/60 lg:block">
                        © 2026 ARK University. All rights reserved.
                    </div>

                    <div className="ark-float pointer-events-none absolute bottom-20 right-12 hidden h-32 w-32 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm lg:block" />
                </section>

                {/* Right login panel */}
                <section className="flex min-h-[600px] items-center justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-12">
                    <div className="ark-fade-up w-full max-w-md">
                        <div className="mb-9 lg:hidden">
                            <div className="flex items-center justify-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102b4e] text-white">
                                    <GraduationCap size={26} />
                                </div>
                                <span className="text-xl font-bold text-[#102b4e]">
                                    ARK University
                                </span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                                UNIVERSITY PORTAL
                            </p>

                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                Welcome back
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Sign in with your university account to continue.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    University Email
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        placeholder="name@arkuniversity.edu"
                                        autoComplete="username"
                                        required
                                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                                    />
                                </div>

                                {errors.email && (
                                    <p className="mt-2 text-xs text-red-600">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>
                                </div>

                                <div className="relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-2 text-xs text-red-600">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Remember me */}
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData("remember", e.target.checked)
                                        }
                                        className="h-4 w-4 rounded border-slate-300 accent-blue-800 focus:ring-blue-600"
                                    />
                                    Remember me
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#12365d] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#194878] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? "Signing in..." : "Sign In"}
                                {!processing && (
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                )}
                            </button>
                        </form>

                        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <ShieldCheck size={15} />
                            Your account is protected by secure authentication.
                        </div>

                        <p className="mt-10 text-center text-xs text-slate-400 lg:hidden">
                            © 2026 ARK University. All rights reserved.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}