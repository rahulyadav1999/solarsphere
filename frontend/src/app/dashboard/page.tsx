
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import {
  getProperties,
  createProperty,
  type Property,
} from "@/lib/api/properties";
export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [signingOut, setSigningOut] = useState(false);
    
    const [properties, setProperties] = useState<Property[]>([]);
    const [propertiesLoading, setPropertiesLoading] = useState(false);
    const [propertiesError, setPropertiesError] = useState("");    
 
   const [showPropertyForm, setShowPropertyForm] = useState(false);
const [propertySaving, setPropertySaving] = useState(false);
const [propertyFormError, setPropertyFormError] = useState("");

const [propertyForm, setPropertyForm] = useState({
    name: "",
    property_type: "residential" as "residential" | "commercial",
    address_line: "",
    city: "",
    state: "",
    postal_code: "",
    country: "India",
});

    useEffect(() => {
        let mounted = true;
        
        async function loadUserProperties() {
    setPropertiesLoading(true);
    setPropertiesError("");

    try {
        const data = await getProperties();

        if (mounted) {
            setProperties(data);
        }
    } catch (error) {
        if (mounted) {
            setPropertiesError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong while loading properties."
            );
        }
    } finally {
        if (mounted) {
            setPropertiesLoading(false);
        }
    }
}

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
            loadUserProperties();
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [router]);
 
async function handleCreateProperty(
    event: React.FormEvent<HTMLFormElement>
) {
    event.preventDefault();

    setPropertySaving(true);
    setPropertyFormError("");

    try {
        const newProperty = await createProperty(propertyForm);

        setProperties((current) => [newProperty, ...current]);

        setPropertyForm({
            name: "",
            property_type: "residential",
            address_line: "",
            city: "",
            state: "",
            postal_code: "",
            country: "India",
        });

        setShowPropertyForm(false);
    } catch (error) {
        setPropertyFormError(
            error instanceof Error
                ? error.message
                : "Unable to create your property."
        );
    } finally {
        setPropertySaving(false);
    }
}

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
    <div className="flex items-center justify-between">
        <span className="text-2xl" aria-hidden="true">⌂</span>
        <span className="rounded-full bg-[#F5F2E9] px-3 py-1 text-xs font-semibold text-[#153D32]">
            {properties.length} saved
        </span>
    </div>

    <h3 className="mt-5 text-lg font-semibold text-[#153D32]">
        My Properties
    </h3>

    <p className="mt-2 text-sm leading-6 text-[#747D75]">
        Your registered properties for solar planning.
    </p>

<button
    type="button"
    onClick={() => setShowPropertyForm((current) => !current)}
    className="mt-5 rounded-full bg-[#153D32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245747]"
>
    {showPropertyForm ? "Cancel" : "+ Add property"}
</button>

{showPropertyForm && (
    <form
        onSubmit={handleCreateProperty}
        className="mt-5 space-y-4 rounded-xl border border-[#E5E4DA] bg-[#FAF9F5] p-5"
    >
        <h4 className="font-semibold text-[#153D32]">
            Register a property
        </h4>

        <div>
            <label className="mb-1 block text-sm font-medium">Property name</label>
            <input
                required
                minLength={2}
                maxLength={120}
                value={propertyForm.name}
                onChange={(e) => setPropertyForm((current) => ({ ...current, name: e.target.value }))}
                className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                placeholder="e.g. My Home"
            />
        </div>

        <div>
            <label className="mb-1 block text-sm font-medium">Property type</label>
            <select
                value={propertyForm.property_type}
                onChange={(e) => setPropertyForm((current) => ({
                    ...current,
                    property_type: e.target.value as "residential" | "commercial",
                }))}
                className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
            >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
            </select>
        </div>

        <div>
            <label className="mb-1 block text-sm font-medium">Address</label>
            <input
                required
                minLength={5}
                maxLength={255}
                value={propertyForm.address_line}
                onChange={(e) => setPropertyForm((current) => ({ ...current, address_line: e.target.value }))}
                className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                placeholder="Street, building, area"
            />
        </div>

        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="mb-1 block text-sm font-medium">City</label>
                <input
                    required
                    value={propertyForm.city}
                    onChange={(e) => setPropertyForm((current) => ({ ...current, city: e.target.value }))}
                    className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                    placeholder="Hyderabad"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">State</label>
                <input
                    required
                    value={propertyForm.state}
                    onChange={(e) => setPropertyForm((current) => ({ ...current, state: e.target.value }))}
                    className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                    placeholder="Telangana"
                />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="mb-1 block text-sm font-medium">Postal code</label>
                <input
                    required
                    minLength={6}
                    maxLength={10}
                    value={propertyForm.postal_code}
                    onChange={(e) => setPropertyForm((current) => ({ ...current, postal_code: e.target.value }))}
                    className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                    placeholder="500001"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">Country</label>
                <input
                    required
                    maxLength={100}
                    value={propertyForm.country}
                    onChange={(e) => setPropertyForm((current) => ({ ...current, country: e.target.value }))}
                    className="w-full rounded-lg border border-[#E5E4DA] bg-white px-3 py-2"
                />
            </div>
        </div>

        {propertyFormError && (
            <p role="alert" className="text-sm text-red-600">
                {propertyFormError}
            </p>
        )}

        <button
            type="submit"
            disabled={propertySaving}
            className="rounded-full bg-[#153D32] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
            {propertySaving ? "Saving..." : "Save property"}
        </button>
    </form>
)}

    {propertiesLoading ? (
        <p className="mt-5 text-sm text-[#747D75]">
            Loading your properties...
        </p>
    ) : propertiesError ? (
        <p className="mt-5 text-sm text-red-600" role="alert">
            {propertiesError}
        </p>
    ) : properties.length === 0 ? (
        <p className="mt-5 text-sm text-[#8B9E43]">
            No properties yet. Add your first property soon.
        </p>
    ) : (
        <div className="mt-5 space-y-3">
            {properties.map((property) => (
                <div
                    key={property.id}
                    className="rounded-xl border border-[#E5E4DA] p-4"
                >
                    <p className="font-semibold text-[#153D32]">
                        {property.name}
                    </p>
                    <p className="mt-1 text-sm text-[#747D75]">
                        {property.city}, {property.state}
                    </p>
                    <p className="mt-1 text-xs capitalize text-[#8B9E43]">
                        {property.property_type}
                    </p>
                </div>
            ))}
        </div>
    )}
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
    Your property is registered. Rooftop assessment and solar planning are coming next.
</p>                </section>

                <footer className="mt-12 border-t border-[#E5E4DA] py-6 text-center text-xs text-[#747D75]">
                    SolarSphere · Solar intelligence. Clearer decisions.
                </footer>
            </div>
        </main>
    );
}
