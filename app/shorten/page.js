"use client"
import React, { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setGenerated] = useState("")
    const generate = () => {
        if (!url.trim() || !shorturl.trim()) {
    alert("URL aur short text dono bharo")
    return
  }
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                seturl("")
                setshorturl("")
                console.log(result)
                alert(result.message)
            }
            )
            .catch((error) => console.error(error));
    }

    return (
        <div className='mx-4 my-8 w-auto max-w-3xl min-w-0 p-5 sm:mx-auto sm:my-16 bg-white border border-slate-400 rounded-lg flex flex-col gap-6'>
            <h1 className='font-bold sm:text-2xl text-xl text-center'>Generate Your short URL</h1>
            <div className='flex w-full min-w-0 flex-col gap-4'>
                <input type="text" placeholder='Enter Your URL'
                    value={url}
                    onChange={e => { seturl(e.target.value) }} className='bg-white border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none rounded-md px-4 py-2.5 outline:none focus:outline-purple-600' />
                <input type="text" className='px-4 py-2 border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none rounded-md bg-gray-50' placeholder='Enter Your preferred short URL text'
                    value={shorturl}
                    onChange={e => { setshorturl(e.target.value) }} />
                <button onClick={generate} className='bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white p-3 shadow-lg rounded-lg py-1 mx-2 font-bold'>Generate</button>
            </div>
            {generated && <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2"> <span className='font-bold text-lg'>Your Link </span>
                <code className="break-all rounded bg-slate-100 px-2 py-1 text-sm">
                    <Link target="_blank" href={generated}>{generated}</Link>
                </code>
            </div>}

        </div>
    )
}

export default Shorten
