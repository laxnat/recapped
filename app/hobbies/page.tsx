import { createClient } from "@/lib/supabase/server";
import { createHobby, updateHobby, deleteHobby } from "./actions";
import { logout } from "../logout/actions";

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
                    <li key={hobby.id}>
                        <form style={{ display: "inline "}}>
                            <input type="hidden" name="id" value={hobby.id} />
                            <input 
                                name="name"
                                defaultValue={hobby.name}
                                maxLength={50}
                                required
                            />
                            <button formAction={updateHobby}>Rename</button>
                            <button formAction={deleteHobby}>Delete</button>
                        </form>
                    </li>
                ))}
            </ul>

            <form action={logout}>
                <button type="submit">Log out</button>
            </form>
        </main>
    );
}