
import { data } from "@/app/data"

const ProductById = async ({ params }) => {
    const { id } = await params
    const user = data.find((el) => el.id == id)

    if (!user) {
        return <div className="p-10 text-center text-2xl font-bold">User not found!</div>
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-5">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <img src={user.img} alt={user.name} className="mx-auto h-32 w-32 rounded-full object-cover" />

                <h1 className="mt-4 text-center text-3xl font-bold text-gray-800">{user.name}</h1>

                <div className="mt-8 space-y-4">

                    <p className="flex justify-between border-b pb-3">
                        <span className="text-gray-500">Name</span>
                        <span className="font-semibold">{user.name}</span>
                    </p>

                    <p className="flex justify-between border-b pb-3">
                        <span className="text-gray-500">Age</span>
                        <span className="font-semibold">{user.age}</span>
                    </p>

                    <p className="flex justify-between border-b pb-3">
                        <span className="text-gray-500">Job</span>
                        <span className="font-semibold">{user.job}</span>
                    </p>

                    <p className="flex justify-between border-b pb-3">
                        <span className="text-gray-500">Status</span>
                        <span className={user.status ? "font-semibold text-green-600" : "font-semibold text-red-600"}>
                            {user.status ? "Active" : "Inactive"}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default ProductById
