"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createHobby(formData: FormData) {
    const supabase = await createClient();

    const name = formData.get("name") as string;

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { error } = await supabase
        .from("hobbies")
        .insert({ name, user_id: user.id })
        .select();

    if (error) {
        const message = 
            error.code === "23505"
                ? `You already have a hobby called "${name}"`
                : error.message;
        redirect(`/hobbies?error=${encodeURIComponent(message)}`);
    }

    revalidatePath("/hobbies");
    redirect("/hobbies");
}

export async function updateHobby(formData: FormData) {
    const supabase = await createClient();

    const id = formData.get("id") as string;
    const name = formData.get("name") as string;

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { error } = await supabase
        .from("hobbies")
        .update({ name })
        .eq("id", id);

    if (error) {
        const message = 
            error.code === "23505"
                ? `You already have a hobby called "${name}"`
                : error.message;
        redirect(`/hobbies?error=${encodeURIComponent(message)}`);
    }

    revalidatePath("/hobbies");
    redirect("/hobbies");
}

export async function deleteHobby(formData: FormData) {
    const supabase = await createClient();

    const id = formData.get("id") as string;

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { error } = await supabase
        .from("hobbies")
        .delete()
        .eq("id", id);

    if (error) {
        redirect(`/hobbies?error=${encodeURIComponent(error.message)}`);
    }

    revalidatePath("/hobbies");
    redirect("/hobbies");
}