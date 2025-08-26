import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center sm:text-left">
          Workshop: Zustand + Next.js 15
        </h1>
        <p className="max-w-lg text-center sm:text-left">
          ตัวอย่างการใช้งาน Zustand กับ Next.js 15 โดยแยกส่วนคำนวณออกเป็น
          client component และ server component
        </p>
        <Link href="/calculator" className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          ไปที่ Calculator
        </Link>
      </main>
      <footer className="row-start-3">

      </footer>
    </div>
  );
}
