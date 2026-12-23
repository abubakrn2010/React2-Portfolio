
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { data as users } from './data'


const Page = () => {
     
    const [data, setdata] = useState(users)
    const [openAddModal, setOpenAddModal] = useState(false)
    const [openEditModal, setOpenEditModal] = useState(false)
    const [idx, setIdx] = useState(null)
    const [search, setsearch] = useState('')
    const [nameinp, setnameinp] = useState('')
    const [ageinp, setageinp] = useState('')
    const [jobinp, setjobinp] = useState('')
    const [imginp, setimginp] = useState('')
    const [statusinp, setstatusinp] = useState(true)

    const handleAdd = (e) => {
        e.preventDefault()
        const newUser = {
             id: Date.now(),
              name: e.target.name.value,
               img: e.target.img.value,
                age: e.target.age.value,
                 job: e.target.job.value,
                  status: e.target.status.value === 'true' 
                }
        setdata((prev) => [...prev, newUser])
        setOpenAddModal(false)
        e.target.reset()
    }

    const handleEdit = (user) => {
        setnameinp(user.name)
        setageinp(user.age)
        setjobinp(user.job)
        setimginp(user.img)
        setstatusinp(user.status)
        setIdx(user.id)
        setOpenEditModal(true)
    }

    const handleSave = (e) => {
        e.preventDefault()
        const newUser = {
             id: idx,
              name: e.target.name.value,
               img: e.target.img.value,
                age: e.target.age.value,
                 job: e.target.job.value,
                  status: e.target.status.value === 'true' 
                }
        setdata((prev) => prev.map((el) => el.id === idx ? newUser : el))
        setOpenEditModal(false)
        setIdx(null)
    }

    const deletedData = (id) => {
        setdata((prev) => prev.filter((el) => el.id !== id))
    }

    const filteredData = data.filter((el) => el.name.toLowerCase().includes(search.toLowerCase()))

    return (
        <div className="p-6">
            <div className="mb-5 flex flex-wrap items-center gap-3">
                <button onClick={() => setOpenAddModal(true)} className="rounded bg-green-600 px-5 py-2 text-white">Add User</button>
                <input value={search} onChange={(e) => setsearch(e.target.value)} placeholder="Search user..." className="rounded border border-gray-400 p-2" />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border border-gray-400 text-left">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border p-3">№</th>
                            <th className="border p-3">Image</th>
                            <th className="border p-3">Name</th>
                            <th className="border p-3">Age</th>
                            <th className="border p-3">Job</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((el, i) => (
                            <tr key={el.id}>
                                <td className="border p-3">{i + 1}</td>
                                <td className="border p-3"><img src={el.img} alt={el.name} className="h-10 w-10 rounded-full object-cover" /></td>
                                <td className="border p-3">{el.name}</td>
                                <td className="border p-3">{el.age}</td>
                                <td className="border p-3">{el.job}</td>
                                <td className="border p-3"><span className={el.status ? 'text-green-600' : 'text-red-600'}>{el.status ? 'Active' : 'Inactive'}</span></td>
                                <td className="border p-3">
                                    <div className="flex gap-2">
                                        <button onClick={() => handleEdit(el)} className="rounded bg-blue-500 px-3 py-1 text-white">Edit</button>
                                        <button onClick={() => deletedData(el.id)} className="rounded bg-red-500 px-3 py-1 text-white">Delete</button>
                                      <Link href={`/products/${el.id}`}> <button className="rounded bg-green-500 px-3 py-1 text-white">Info</button> </Link>  
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>


                
            </div>

            {openAddModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                    <form onSubmit={handleAdd} className="w-full max-w-md rounded bg-white p-5">
                        <h2 className="mb-4 text-xl font-bold">Add User</h2>
                        <div className="flex flex-col gap-3">
                            <input name="name" placeholder="Name" required className="rounded border p-2" />
                            <input name="img" placeholder="Image URL" required className="rounded border p-2" />
                            <input name="age" type="number" placeholder="Age" required className="rounded border p-2" />
                            <input name="job" placeholder="Job" required className="rounded border p-2" />
                            <select name="status" defaultValue="true" className="rounded border p-2">
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white">Add</button>
                            <button type="button" onClick={() => setOpenAddModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {openEditModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
                    <form onSubmit={handleSave} className="w-full max-w-md rounded bg-white p-5">
                        <h2 className="mb-4 text-xl font-bold">Edit User</h2>
                        <div className="flex flex-col gap-3">
                            <input defaultValue={nameinp} name="name" placeholder="Name" required className="rounded border p-2" />
                            <input defaultValue={imginp} name="img" placeholder="Image URL" required className="rounded border p-2" />
                            <input defaultValue={ageinp} name="age" type="number" placeholder="Age" required className="rounded border p-2" />
                            <input defaultValue={jobinp} name="job" placeholder="Job" required className="rounded border p-2" />
                            <select defaultValue={String(statusinp)} name="status" className="rounded border p-2">
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">Save</button>
                            <button type="button" onClick={() => { setOpenEditModal(false); setIdx(null) }} className="rounded bg-gray-400 px-4 py-2 text-white">Cancel</button>
                        </div>
                    </form>
                </div>
            )}
            
        </div>
    )
}

export default Page
