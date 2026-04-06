import { useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";

/*
|--------------------------------------------------------------------------
| Guest Layout (dibuat langsung disini supaya tidak error import)
|--------------------------------------------------------------------------
*/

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

/*
|--------------------------------------------------------------------------
| Register Page
|--------------------------------------------------------------------------
*/

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Membership | Dyola" />

            {/* TITLE */}
            <div className="text-center mb-8">
                <h2 className="text-2xl font-light tracking-[0.4em] text-white uppercase italic">
                    Register
                </h2>
                <div className="h-[1px] w-10 bg-yellow-600 mx-auto mt-2"></div>
            </div>

            <form onSubmit={submit} className="space-y-6">
                {/* NAME */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[9px] block mb-2 font-bold text-left px-1">
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={data.name}
                        placeholder="YOUR NAME"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-2 transition-all placeholder:text-gray-800"
                        onChange={(e) => setData("name", e.target.value)}
                        required
                    />

                    {errors.name && (
                        <p className="text-red-500 text-[10px] mt-1 italic text-left">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* EMAIL */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[9px] block mb-2 font-bold text-left px-1">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        placeholder="EMAIL@DYOLA.COM"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-2 transition-all placeholder:text-gray-800"
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />

                    {errors.email && (
                        <p className="text-red-500 text-[10px] mt-1 italic text-left">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* PASSWORD */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[9px] block mb-2 font-bold text-left px-1">
                        Access Key
                    </label>

                    <input
                        type="password"
                        value={data.password}
                        placeholder="••••••••"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-2 transition-all placeholder:text-gray-800"
                        onChange={(e) => setData("password", e.target.value)}
                        required
                    />

                    {errors.password && (
                        <p className="text-red-500 text-[10px] mt-1 italic text-left">
                            {errors.password}
                        </p>
                    )}
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                    <label className="text-gray-500 tracking-[0.2em] uppercase text-[9px] block mb-2 font-bold text-left px-1">
                        Confirm Access Key
                    </label>

                    <input
                        type="password"
                        value={data.password_confirmation}
                        placeholder="••••••••"
                        className="w-full bg-transparent border-0 border-b border-white/20 text-white focus:ring-0 focus:border-yellow-600 px-1 py-2 transition-all placeholder:text-gray-800"
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        required
                    />
                </div>

                {/* BUTTON */}
                <button
                    className="w-full py-4 bg-yellow-600 text-black hover:bg-white transition-all duration-700 font-bold tracking-[0.4em] uppercase text-[10px] mt-4"
                    disabled={processing}
                >
                    {processing ? "Processing..." : "Create Account"}
                </button>

                {/* LOGIN LINK */}
                <div className="text-center mt-8">
                    <Link
                        href={route("login")}
                        className="text-[10px] font-bold uppercase tracking-[0.3em] text-white border-b border-yellow-600 pb-1 hover:text-yellow-600 transition-all"
                    >
                        Already a Member? Login
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
