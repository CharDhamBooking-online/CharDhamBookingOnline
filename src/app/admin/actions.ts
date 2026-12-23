"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function value(formData: FormData, key: string) {
  const item = formData.get(key);
  return typeof item === "string" ? item.trim() : "";
}

function checked(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function splitList(input: string) {
  return input.split(",").map((item) => item.trim()).filter(Boolean);
}

function finish(path: string) {
  revalidatePath("/admin");
  revalidatePath(path);
  redirect(`${path}?saved=1`);
}

export async function savePackage(formData: FormData) {
  const supabase = await requireAdmin();
  const parsed = z.object({
    id: z.union([z.literal(""), z.string().uuid()]),
    slug: z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: z.string().min(2).max(120),
    travelOption: z.enum(["road", "air"]),
    description: z.string().max(2000),
    price: z.string().max(13).regex(/^(?:\d+(?:\.\d{1,2})?)?$/),
    priceNote: z.string().max(200),
  }).safeParse({
    id: value(formData, "id"),
    slug: value(formData, "slug"),
    name: value(formData, "name"),
    travelOption: value(formData, "travelOption"),
    description: value(formData, "description"),
    price: value(formData, "price"),
    priceNote: value(formData, "priceNote"),
  });
  if (!parsed.success) redirect("/admin/packages?error=invalid");

  const row = {
    slug: parsed.data.slug,
    name: parsed.data.name,
    travel_option: parsed.data.travelOption,
    description: parsed.data.description,
    price: parsed.data.price ? Number(parsed.data.price) : null,
    price_note: parsed.data.priceNote || null,
    published: checked(formData, "published"),
  };
  const result = parsed.data.id
    ? await supabase.from("packages").update(row).eq("id", parsed.data.id)
    : await supabase.from("packages").insert(row);
  if (result.error) redirect("/admin/packages?error=save");
  finish("/admin/packages");
}

export async function deletePackage(formData: FormData) {
  const supabase = await requireAdmin();
  const id = z.string().uuid().safeParse(value(formData, "id"));
  if (!id.success) redirect("/admin/packages?error=invalid");
  const { error } = await supabase.from("packages").delete().eq("id", id.data);
  if (error) redirect("/admin/packages?error=delete");
  finish("/admin/packages");
}

export async function saveHotel(formData: FormData) {
  const supabase = await requireAdmin();
  const parsed = z.object({
    id: z.union([z.literal(""), z.string().uuid()]),
    name: z.string().min(2).max(150),
    location: z.string().min(2).max(200),
    description: z.string().max(2000),
    facilities: z.string().max(1000),
    roomTypes: z.string().max(500),
    imageUrl: z.union([z.literal(""), z.string().url().max(1000).refine((url) => url.startsWith("https://"))]),
  }).safeParse({
    id: value(formData, "id"),
    name: value(formData, "name"),
    location: value(formData, "location"),
    description: value(formData, "description"),
    facilities: value(formData, "facilities"),
    roomTypes: value(formData, "roomTypes"),
    imageUrl: value(formData, "imageUrl"),
  });
  if (!parsed.success) redirect("/admin/hotels?error=invalid");

  const row = {
    name: parsed.data.name,
    location: parsed.data.location,
    description: parsed.data.description,
    facilities: splitList(parsed.data.facilities),
    room_types: splitList(parsed.data.roomTypes),
    image_url: parsed.data.imageUrl || null,
    published: checked(formData, "published"),
  };
  const result = parsed.data.id
    ? await supabase.from("hotels").update(row).eq("id", parsed.data.id)
    : await supabase.from("hotels").insert(row);
  if (result.error) redirect("/admin/hotels?error=save");
  finish("/admin/hotels");
}

export async function deleteHotel(formData: FormData) {
  const supabase = await requireAdmin();
  const id = z.string().uuid().safeParse(value(formData, "id"));
  if (!id.success) redirect("/admin/hotels?error=invalid");
  const { error } = await supabase.from("hotels").delete().eq("id", id.data);
  if (error) redirect("/admin/hotels?error=delete");
  finish("/admin/hotels");
}

export async function saveVehicle(formData: FormData) {
  const supabase = await requireAdmin();
  const parsed = z.object({
    id: z.union([z.literal(""), z.string().uuid()]),
    name: z.string().min(2).max(150),
    vehicleType: z.string().min(2).max(80),
    seatingCapacity: z.coerce.number().int().min(1).max(80),
    features: z.string().max(1000),
    imageUrl: z.union([z.literal(""), z.string().url().max(1000).refine((url) => url.startsWith("https://"))]),
  }).safeParse({
    id: value(formData, "id"),
    name: value(formData, "name"),
    vehicleType: value(formData, "vehicleType"),
    seatingCapacity: value(formData, "seatingCapacity"),
    features: value(formData, "features"),
    imageUrl: value(formData, "imageUrl"),
  });
  if (!parsed.success) redirect("/admin/vehicles?error=invalid");

  const row = {
    name: parsed.data.name,
    vehicle_type: parsed.data.vehicleType,
    seating_capacity: parsed.data.seatingCapacity,
    features: splitList(parsed.data.features),
    image_url: parsed.data.imageUrl || null,
    published: checked(formData, "published"),
  };
  const result = parsed.data.id
    ? await supabase.from("vehicles").update(row).eq("id", parsed.data.id)
    : await supabase.from("vehicles").insert(row);
  if (result.error) redirect("/admin/vehicles?error=save");
  finish("/admin/vehicles");
}

export async function deleteVehicle(formData: FormData) {
  const supabase = await requireAdmin();
  const id = z.string().uuid().safeParse(value(formData, "id"));
  if (!id.success) redirect("/admin/vehicles?error=invalid");
  const { error } = await supabase.from("vehicles").delete().eq("id", id.data);
  if (error) redirect("/admin/vehicles?error=delete");
  finish("/admin/vehicles");
}

export async function updateEnquiryStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const parsed = z.object({
    id: z.string().uuid(),
    status: z.enum(["new", "contacted", "converted", "closed"]),
  }).safeParse({
    id: value(formData, "id"),
    status: value(formData, "status"),
  });
  if (!parsed.success) redirect("/admin?error=invalid");
  const { error } = await supabase
    .from("enquiries")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);
  const returnTo = value(formData, "returnTo");
  const destination = returnTo === "/admin/enquiries" ? returnTo : "/admin";
  if (error) redirect(`${destination}?error=update`);
  finish(destination);
}

export async function updateBookingStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const parsed = z.object({
    id: z.string().uuid(),
    status: z.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]),
  }).safeParse({
    id: value(formData, "id"),
    status: value(formData, "status"),
  });
  if (!parsed.success) redirect("/admin/bookings?error=invalid");
  const { error } = await supabase
    .from("bookings")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);
  if (error) redirect("/admin/bookings?error=update");
  finish("/admin/bookings");
}

export async function createBookingFromEnquiry(formData: FormData) {
  const supabase = await requireAdmin();
  const enquiryId = z.string().uuid().safeParse(value(formData, "id"));
  if (!enquiryId.success) redirect("/admin/enquiries?error=invalid");
  const reference = `CHB-B-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const { error } = await supabase.rpc("create_booking_from_enquiry", {
    p_enquiry_id: enquiryId.data,
    p_reference: reference,
  });
  if (error) redirect("/admin/enquiries?error=booking");
  revalidatePath("/admin/bookings");
  finish("/admin/enquiries");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
