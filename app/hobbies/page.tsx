import { createClient } from "@/lib/supabase/server";
import { createHobby } from "./actions";
import { logout } from "../logout/actions";
import { log } from "console";

export default async function HobbiesPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string }>;
}) {
    const {error} = await searchParams;
    const supabase = await createClient();
    const { data: hobbies } = await supabase.from("hobbies").select();

    return (
        <main>
            <h1>Hobbies</h1>

            <form>
                <label htmlFor="name">New hobby</label>
                <input
                    id="name"
                    name="name"
                    maxLength={50}
                    required
                />
                <button formAction={createHobby}>Add</button>
            </form>

            {error && <p>{error}</p>}

            <ul>
                {hobbies?.map((hobby) => (
                    <li key={hobby.id}>{hobby.name}</li>
                ))}
            </ul>

            <form action={logout}>
                <button type="submit">Log out</button>
            </form>
        </main>
    );
}