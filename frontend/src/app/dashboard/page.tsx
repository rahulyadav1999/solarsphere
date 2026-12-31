
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [signingOut, setSigningOut] = useState(false);

    useEffect(() => {
        let mounted = true;

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!mounted) return;

            if (!session) {
                setUser(null);
                router.replace("/signin");
            } else {
                setUser(session.user);
                setLoading(false);
            }
        });

        supabase.auth.getSession().then(({ data, error }) => {
            if (!mounted) return;

            if (error || !data.session) {
                router.replace("/signin");
                return;
            }

            setUser(data.session.user);
            setLoading(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [router]);

    async function handleSignOut() {
        setSigningOut(true);

        const { error } = await supabase.auth.signOut();

        if (error) {
            setSigningOut(false);
            return;
        }

        router.replace("/signin");
    }

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#F5F2E9]">
                <p className="text-sm text-[#747D75]">
                    Loading your SolarSphere workspace...
                </p>
            </main>
        );
    }

    if (!user) return null;

    const fullName =
        user.user_metadata?.full_name ||
        user.email?.split("@")[0] ||
        "SolarSphere User";

    return (
        <main className="min-h-screen bg-[#F5F2E9]">
            <header className="border-b border-[#E5E4DA] bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#153D32] text-lg text-[#D5E66B]">
                            ◉
                        </span>
                        <span className="text-xl font-semibold tracking-tight text-[#153D32]">
                            SolarSphere
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-[#747D75] sm:block">
                            {user.email}
                        </span>
                        <button
                            onClick={handleSignOut}
                            disabled={signingOut}
                            className="rounded-full border border-[#E5E4DA] px-5 py-2.5 text-sm font-semibold text-[#153D32] transition hover:bg-[#F5F2E9] disabled:opacity-60"
                        >
                            {signingOut ? "Signing out..." : "Sign out"}
                        </button>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
                <section>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#8B9E43]">
                        YOUR SOLAR WORKSPACE
                    </p>

                    <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#153D32] sm:text-4xl">
                        Welcome back, {fullName}.
                    </h1>

                    <p className="mt-3 max-w-2xl leading-7 text-[#747D75]">
                        Your journey towards smarter energy decisions starts here.
                        Manage your properties and explore your solar opportunities
                        from one place.
                    </p>
                </section>

                <section className="mt-12">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-semibold text-[#153D32]">
                                Your workspace
                            </h2>
                            <p className="mt-1 text-sm text-[#747D75]">
                                Your solar planning tools, organized in one place.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">⌂</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                My Properties
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Add and manage the properties you want to evaluate for solar.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Property management — coming next
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">☀</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                Rooftop Assessment
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Understand your rooftop&apos;s potential for solar installation.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Coming soon
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">₹</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                Financial Planning
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Explore estimated installation costs, savings and returns.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Coming soon
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">⌁</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                Solar Benefits
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Discover relevant government schemes and financing options.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Coming soon
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">◷</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                Energy Monitoring
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Track your solar system&apos;s performance and energy generation.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Coming soon
                            </p>
                        </article>

                        <article className="rounded-2xl border border-[#E5E4DA] bg-white p-7">
                            <span className="text-2xl" aria-hidden="true">✳</span>
                            <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
                                AI Diagnostics
                            </h3>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-[#747D75]">
                                Explore intelligent solar panel health and performance insights.
                            </p>
                            <p className="mt-5 text-sm font-semibold text-[#8B9E43]">
                                Coming soon
                            </p>
                        </article>
                    </div>
                </section>

                <section className="mt-10 rounded-2xl bg-[#153D32] p-8 text-white sm:p-10">
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#D5E66B]">
                        YOUR NEXT STEP
                    </p>
                    <h2 className="mt-4 text-2xl font-semibold">
                        Start with your property.
                    </h2>
                    <p className="mt-3 max-w-xl leading-7 text-[#D0DCD2]">
                        Your property details will become the foundation for rooftop
                        assessment, solar estimates and personalized recommendations.
                    </p>
                    <p className="mt-6 text-sm font-semibold text-[#D5E66B]">
                        Property management is our next development milestone.
                    </p>
                </section>

                <footer className="mt-12 border-t border-[#E5E4DA] py-6 text-center text-xs text-[#747D75]">
                    SolarSphere · Solar intelligence. Clearer decisions.
                </footer>
            </div>
        </main>
    );
}
