import { useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { setAuthToken } from "utils/api";

// Guest Layout
const GuestLayout = ({ children }) => (
    <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-neutral-950 font-sans">
        <div className="mb-12 text-center">
            <Link href="/" className="flex flex-col items-center gap-2">
                <div className="bg-white text-black w-12 h-12 flex items-center justify-center font-black italic rounded-xl text-xl">
                    D
                </div>
                <span className="tracking-[0.8em] text-[10px] uppercase font-bold text-white/40">
                    Dyola Luxury
                </span>
            </Link>
        </div>

        <div className="w-full sm:max-w-md px-10 py-12 bg-white/[0.02] backdrop-blur-3xl border border-white/5 shadow-2xl rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent"></div>
            {children}
        </div>
    </div>
);

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onSuccess: (response) => {
                // If the response includes a token, store it
                if (response?.props?.auth?.token) {
                    setAuthToken(response.props.auth.token);
                }
            },
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in | Dyola" />

            <div className="text-center mb-10">
                <h2 className="text-2xl font-light tracking-[0.5em] text-white uppercase italic text-center">
                    Login
                </h2>
                <div className="h-[1px] w-12 bg-yellow-600 mx-auto mt-3"></div>
            </div>

            <form onSubmit={submit} className="space-y-8 text-left">
                {/* EMAIL */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[10px] block mb-2 font-bold px-1">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        placeholder="EMAIL@DYOLA.COM"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-3 transition-all placeholder:text-gray-800"
                        onChange={(e) => setData("email", e.target.value)}
                    />

                    {errors.email && (
                        <p className="text-red-500 text-[10px] mt-1 italic tracking-widest">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* PASSWORD */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[10px] block mb-2 font-bold px-1">
                        Access Key
                    </label>

                    <input
                        type="password"
                        value={data.password}
                        placeholder="••••••••"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-3 transition-all placeholder:text-gray-800"
                        onChange={(e) => setData("password", e.target.value)}
                    />

                    {errors.password && (
                        <p className="text-red-500 text-[10px] mt-1 italic tracking-widest">
                            {errors.password}
                        </p>
                    )}
                </div>

                {/* LOGIN BUTTON */}
                <button
                    className="w-full py-4 bg-yellow-600 text-black hover:bg-white transition-all duration-700 font-bold tracking-[0.5em] uppercase text-[11px] mt-6"
                    disabled={processing}
                >
                    {processing ? "Verifying..." : "Sign In"}
                </button>
            </form>

            {/* EXTRA LINKS */}
            <div className="mt-8 text-center text-[10px] tracking-[0.2em] uppercase text-white/40">
                <div className="flex justify-center gap-6">
                    {/* REGISTER */}
                    <Link
                        href={route("register")}
                        className="hover:text-yellow-500 transition"
                    >
                        Create Account
                    </Link>

                    {/* FORGOT PASSWORD */}
                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className="hover:text-yellow-500 transition"
                        >
                            Forgot Password
                        </Link>
                    )}
                </div>
            </div>
        </GuestLayout>
    );
}
