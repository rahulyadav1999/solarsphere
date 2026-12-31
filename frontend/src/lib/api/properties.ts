export interface Property {
  id: string;
  name: string;
  property_type: "residential" | "commercial";
  address_line: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
  updated_at: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getAccessToken(): Promise<string> {
  const { supabase } = await import("@/lib/supabase/client");
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session?.access_token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return session.access_token;
}

export async function getProperties(): Promise<Property[]> {
  const token = await getAccessToken();

  const response = await fetch(`${API_URL}/api/v1/properties/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Unable to load your properties.");
  }

  return response.json();
}
export interface PropertyCreate {
  name: string;
  property_type: "residential" | "commercial";
  address_line: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export async function createProperty(
  property: PropertyCreate
): Promise<Property> {
  const token = await getAccessToken();

  const response = await fetch(`${API_URL}/api/v1/properties/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail || "Unable to create your property."
    );
  }

  return response.json();
}
