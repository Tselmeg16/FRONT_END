import { useRouter } from "next/router";

export default function Home() {
    const router = useRouter();
    return (
        <div className="bg-black h-full">
            <div className="grid grid-cols-3 gap-4 px-5">
                <button
                    className="bg-red-500 hover:bg-white rounded-lg overflow-hidden border-gray-300 w-full h-full cursor-pointer"
                    onClick={() => router.push("/1uliral/ehnii_hicheel")}
                >
                    <div className="h-80 w-full relative">
                    </div>
                    <p className="text-center text-black font-semibold mt-3">Ehnii Hicheel</p>
                </button>
            </div>
        </div>
    );
}