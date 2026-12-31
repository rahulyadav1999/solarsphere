
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function SignUpPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


async function handleSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setError("");
    setSuccess("");
    setLoading(true);

    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    try {
        const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });

        if (signUpError) {
            setError(signUpError.message);
            return;
        }

        if (data.session) {
            setSuccess("Your account has been created and you are signed in.");
        } else {
            setSuccess(
                "Your account has been created. Please check your email for a verification link."
            );
        }

        form.reset();
    } catch {
        setError("Something went wrong. Please try again.");
    } finally {
        setLoading(false);
    }
}

    return (
        <main className="min-h-screen bg-[#F5F2E9]">
            <header className="px-6 py-6 lg:px-12">
                <Link href="/" className="inline-flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#153D32] text-lg text-[#D5E66B]">
                        ◉
                    </span>
                    <span className="text-xl font-semibold tracking-tight text-[#153D32]">
                        SolarSphere
                    </span>
                </Link>
            </header>

            <section className="mx-auto flex max-w-6xl items-center justify-center px-6 py-12 lg:py-20">
                <div className="grid w-full overflow-hidden rounded-3xl border border-[#E5E4DA] bg-white shadow-sm lg:grid-cols-2">
                    <div className="flex flex-col justify-between bg-[#153D32] p-10 text-white lg:p-14">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.2em] text-[#D5E66B]">
                                YOUR SOLAR JOURNEY STARTS HERE
                            </p>
                            <h1 className="mt-8 max-w-md text-4xl font-medium leading-tight tracking-tight lg:text-5xl">
                                A smarter way to understand your solar potential.
                            </h1>
                            <p className="mt-6 max-w-md leading-8 text-[#D0DCD2]">
                                Explore your rooftop potential, understand your investment,
                                and make informed energy decisions with SolarSphere.
                            </p>
                        </div>

                        <div className="mt-16">
                            <div className="mb-4 h-px w-full bg-white/20" />
                            <p className="text-sm text-[#D0DCD2]">
                                Solar intelligence. Clearer decisions. A brighter future.
                            </p>
                        </div>
                    </div>

                    <div className="p-8 sm:p-12 lg:p-14">
                        <p className="text-sm font-medium text-[#8B9E43]">
                            CREATE YOUR ACCOUNT
                        </p>

                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#153D32]">
                            Get started with SolarSphere
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#747D75]">
                            Create an account to begin your solar journey.
                        </p>

                        <form onSubmit={handleSignUp} className="mt-9 space-y-5">
                            <div>
                                <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-[#252C28]">
                                    Full name
                                </label>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full rounded-xl border border-[#E5E4DA] bg-white px-4 py-3 text-sm text-[#252C28] outline-none transition placeholder:text-[#A0A69F] focus:border-[#153D32] focus:ring-2 focus:ring-[#153D32]/10"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#252C28]">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    required
                                    className="w-full rounded-xl border border-[#E5E4DA] bg-white px-4 py-3 text-sm text-[#252C28] outline-none transition placeholder:text-[#A0A69F] focus:border-[#153D32] focus:ring-2 focus:ring-[#153D32]/10"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#252C28]">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Create a password"
                                    minLength={8}
                                    required
                                    className="w-full rounded-xl border border-[#E5E4DA] bg-white px-4 py-3 text-sm text-[#252C28] outline-none transition placeholder:text-[#A0A69F] focus:border-[#153D32] focus:ring-2 focus:ring-[#153D32]/10"
                                />
                                <p className="mt-2 text-xs text-[#747D75]">
                                    Use at least 8 characters.
                                </p>
                            </div>

                            {error && (
                                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                                    {error}
                                </p>
                            )}

                            {success && (
                                <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">
                                    {success}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-full bg-[#153D32] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#245B49] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating account..." : "Create account"}
                                {!loading && <span className="ml-2" aria-hidden="true">↗</span>}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-sm text-[#747D75]">
                            Already have an account?{" "}
                            <Link href="/signin" className="font-semibold text-[#153D32] underline-offset-4 hover:underline">
                                Sign in
                            </Link>
                        </p>

                        <p className="mt-6 text-center text-xs text-[#A0A69F]">
                            By continuing, you agree to our terms and privacy policy.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
