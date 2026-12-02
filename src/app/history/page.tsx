import { Button } from "@/components/ui/button";

export default function History() {
    return (
        <div className="flex flex-col items-center justify-center gap-6 px-4">
            <h1 className="text-4xl font-bold text-gray-800 text-center">
                History Page
            </h1>
            <div className="text-center text-gray-600">
                History page from KrasnoslobodtsevAA
            </div>
            <Button>Simple button</Button>
        </div>
    )
}