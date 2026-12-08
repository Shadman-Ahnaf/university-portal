
import { useForm } from "@inertiajs/react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import AuthLayout from "../../../../../frontend/src/layouts/AuthLayout";
import Input from "../../../../../frontend/src/components/ui/Input";
import Button from "../../../../../frontend/src/components/ui/Button";

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post("/login");
    }

    return (
        <AuthLayout portalName="University Portal" portalType="student">
            <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                    id="email"
                    label="University Email"
                    type="email"
                    placeholder="Enter your university email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    icon={<Mail size={19} />}
                    autoComplete="username"
                    required
                />

                {errors.email && (
                    <p className="text-sm text-red-600">{errors.email}</p>
                )}

                <Input
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    icon={<LockKeyhole size={19} />}
                    autoComplete="current-password"
                    required
                />

                {errors.password && (
                    <p className="text-sm text-red-600">{errors.password}</p>
                )}

                <Button type="submit" fullWidth>
                    {processing ? "Signing In..." : "Sign In"}
                    <ArrowRight size={18} />
                </Button>
            </form>
        </AuthLayout>
    );
}
