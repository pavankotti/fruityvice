import { ApiExplorer } from "@/components/api-explorer";
import { ScrollButton } from "@/components/scroll-button";

const buttonClass = "rounded-3xl border border-stone-300 bg-white px-14 py-4 text-sm font-medium uppercase tracking-[0.2em] text-stone-900 transition hover:bg-sky-700 hover:text-white";

export default function Home() {
  return (
    <main className="min-h-screen                                                         ">
      <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 md:px-[12%]">
          <h1 className="mb-6 text-5xl font-light tracking-tight md:text-7xl">Fruityvice</h1>
          <p className="max-w-2xl text-xl font-light leading-[1.6] text-stone-800 md:text-[28px]">A powerful webservice which provides data for all kinds of fruit! You can use Fruityvice to find out interesting information about fruit and educate yourself. The webservice is completely free to use and contribute to.</p>
          <ScrollButton fragment="1" target="services" className={`mr-auto mt-8 ${buttonClass}` }>Get Started</ScrollButton>
        </div>
        <div className="group relative flex min-h-80 items-center justify-center overflow-hidden bg-[#d3d3d3] p-10 md:min-h-screen"><img className="w-full object-contain transition-opacity duration-300 group-hover:opacity-45 md:w-[370px]" src="/cherry.png" alt="Fruityvice" /><div className="absolute bottom-0 left-0 translate-y-full bg-[#939691] px-10 py-6 text-lg font-light text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Artist:<br />J. M.</div></div>
      </section>

      <section id="services" className="grid min-h-[66.666vh] grid-cols-1 md:grid-cols-3">
        <div className="group relative flex min-h-80 items-center justify-center overflow-hidden bg-[#d3d3d3] p-10 md:col-span-1 md:min-h-[66.666vh]"><img className="w-[240px] object-contain transition-opacity duration-300 group-hover:opacity-45 md:w-[300px]" src="/watermelon.png" alt="Watermelon slice" /><div className="absolute bottom-0 left-0 translate-y-full bg-[#939691] px-10 py-6 text-lg font-light text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Artist:<br />J. M.</div></div>
        <div className="flex flex-col justify-center bg-white px-6 py-20 md:col-span-2 md:px-[9%]">
          <h2 className="text-4xl font-light tracking-tight md:text-6xl">What functions does it provide?</h2>
          <p className="mt-8 max-w-4xl text-lg font-light leading-[1.6] text-stone-800 md:text-[24px]">With Fruityvice you can receive interesting data from any fruit of your choosing. On top of that you can add fruits by yourself as well! Added fruits will first have to be approved by an admin to avoid any errors in the data. The shown data is based on 100 grams of the listed fruit.</p>
          <ScrollButton fragment="2" target="how-it-works" className={`mt-12 w-fit ${buttonClass}`}>Learn More</ScrollButton>
        </div>
      </section>

      <section id="how-it-works" className="grid min-h-[66.666vh] grid-cols-1 bg-white md:grid-cols-3">
        <div className="flex flex-col justify-center px-6 py-20 md:col-span-2 md:px-[6%]">
          <h2 className="text-4xl font-light tracking-tight md:text-6xl">How does it work?</h2>
          <p className="mt-8 max-w-3xl text-lg font-light leading-[1.6] text-stone-800 md:text-[24px]">Currently the webservice consists of two functions: receiving data for a specific fruit or all fruit, and a function to add your own data. To receive the shown data, make an HTTP GET call on the resource <strong>/api/fruit/&#123;id&#125;</strong> or <strong>/api/fruit/&#123;name&#125;</strong> of this website&apos;s IP. To add data, make a HTTP PUT call on the resource /api/fruit with the data of a fruit in JSON format in the request body. An ID does not have to be provided.</p>
          <ScrollButton fragment="3" target="api-explorer" className={`mt-12 w-fit ${buttonClass}`}>Try It!</ScrollButton>
        </div>
        <div className="flex min-h-80 items-center justify-center overflow-hidden p-8 md:col-span-1 md:border-l md:border-t-0"><img className="w-full" src="/apiexample.png" alt="Fruityvice API response example" /></div>
      </section>

      <ApiExplorer />
    </main>
  );
}
