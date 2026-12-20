import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <main className="bg-slate-50 min-h-screen overflow-x-clip">
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 lg:min-h-[60vh] lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="flex min-w-0 flex-col gap-4 text-center lg:items-start lg:text-left items-center justify-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
            The Best URL shortener in the market
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            We are the most straight forward URL shortener in the world.Most of the URL shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener
          </p>
          <div className='mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row'>
            <Link href="https://github.com/yash-jaiswaldev/BitLinks.git" target="_blank" className="flex justify-center items-center">
            <button className='bg-white text-slate-800 border border-slate-300 hover:bg-slate-200 p-3 shadow-lg rounded-lg py-2 font-bold flex items-center justify-center gap-2'>
              <Image
                src="/github.svg"
                alt="Company Logo"
                width={20}
                height={20} />
              View on Github</button></Link>
            <Link href="/shorten"><button className='bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-3 shadow-lg rounded-lg py-2 font-bold'>Try Now</button></Link>
          </div>
        </div>
        <div className="relative min-h-65 w-full min-w-0 sm:min-h-85 lg:min-h-105">
          <Image
            src="/vector.jpg"
            alt="vector image"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain mix-blend-darken"
          />
        </div>

      </section>
    </main>
  );
}
