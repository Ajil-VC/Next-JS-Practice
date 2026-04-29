import { revalidatePath } from "next/cache";

type MockUser = {
    id: number;
    name: string;
}
export default async function MockUsers() {

    const res = await fetch("https://69f2126eb15130b973527bd8.mockapi.io/users");
    const users = await res.json();

    async function addUser(formData: FormData) {
        "use server";
        const name = formData.get('name');
        const res = await fetch("https://69f2126eb15130b973527bd8.mockapi.io/users",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"

                },
                body: JSON.stringify({ name })
            }
        );

        const newUser = await res.json();
        revalidatePath("mock-users");
    }

    return (
        <div className="grid grid-cols-4 gap-4 py-10">
            <div>
                <form action={addUser} className="mb-4">
                    <input type="text" name="name" required className="border text-black bg-white p-2 mr-2" />
                    <button type="submit" className="bg-blue-500" >Add User</button>
                </form>
            </div>
            {
                users.map((user: MockUser) => (

                    <div key={user.id} className="p-4 bg-white shadow-md rounded-lg text-gray-700">
                        {user.name}
                    </div>

                ))
            }
        </div>
    )
}