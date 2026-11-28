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
        redirect(`/hobbies?error=${encodeURIComponent(error.message)}`);
    }

    revalidatePath("/hobbies");
    redirect("/hobbies");
}