import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <main className="bg-slate-50">
      <section className="grid grid-cols-2 h-[60vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className="text-3xl font-bold">
            The Best URL shortener in the market
          </p>
          <p className="px-40 text-center">
            We are the most straight forward URL shortener in the world.Most of the URL shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener
          </p>
          <div className='flex gap-3'>
            <Link href="/github"><button className='bg-white text-slate-800 border border-slate-300 hover:bg-slate-200 p-3 shadow-lg rounded-lg py-2 font-bold flex items-center gap-2'>
              <Image
                src="/github.svg"
                alt="Company Logo"
                width={20}
                height={20}/>
                View on Github</button></Link>
            <Link href="/shorten"><button className='bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-3 shadow-lg rounded-lg py-2 font-bold'>Try Now</button></Link>
          </div>
        </div>
        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" alt="vector image" fill={true} src={"/vector.jpg"} />
        </div>

      </section>
    </main>
  );
}
