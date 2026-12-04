"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Summarize() {
    const [url, setUrl] = useState("")

    return (
        <div className="flex flex-col items-center justify-center gap-8 px-4">
            <h1 className="text-5xl font-bold text-gray-800 text-center">
                Summarize Page
            </h1>
            <div className="flex flex-row justify-center items-center gap-2 w-full max-w-xl">
                <Input
                    value={url}
                    onChange={(ev)=>{
                        setUrl(ev.target.value)
                    }}
                    className="flex-1"
                    placeholder="Enter URL"
                />
                <Button className="w-30">Summarize</Button>
            </div>
        </div>
    )
}