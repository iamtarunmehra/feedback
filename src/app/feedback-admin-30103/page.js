'use client'

import { useEffect, useState } from "react"

export default function FeedbackAdmin() {
    const [data, setData] = useState([])

    useEffect(() => {
        const stored =
            JSON.parse(localStorage.getItem("client_feedbacks")) || []
        setData(stored)
    }, [])

    return (
        <div className="min-h-screen bg-slate-950 p-6 text-white">
            <h1 className="text-3xl font-bold mb-6">
                Client Feedback Dashboard
            </h1>

            {data.length === 0 ? (
                <p className="text-slate-400">No feedback received yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border border-slate-800 rounded-xl overflow-hidden">
                        <thead className="bg-slate-900">
                            <tr>
                                <th className="p-3 text-left">Organization</th>
                                <th className="p-3 text-left">Feedback</th>
                                <th className="p-3 text-left">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((fb, i) => (
                                <tr
                                    key={i}
                                    className="border-t border-slate-800 hover:bg-slate-900/60"
                                >
                                    <td className="p-3 font-medium">
                                        {fb.organization}
                                    </td>
                                    <td className="p-3 max-w-xl wrap-break-words">
                                        {fb.message}
                                    </td>
                                    <td className="p-3 text-sm text-slate-400">
                                        {fb.date}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
