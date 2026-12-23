
'use client'



const Error = () => {


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">

            <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-lg">

                <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100">
                        <span className="text-4xl font-bold text-red-500">!</span>
                    </div>
                </div>

                <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
                    Oops! Something went wrong
                </h1>

                <p className="mx-auto max-w-sm text-base leading-7 text-gray-500">
                    We're sorry, but something unexpected happened. Please try again later.
                </p>

                <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-red-400"></div>

                <p className="mt-6 text-sm text-gray-400">
                    We appreciate your patience and understanding.
                </p>

            </div>

        </div>
    )
}

export default Error
