import Image from "next/image";
import Link from "next/link";

export default function Content() {
    return(
        <section>
            <section className="bg-[#f0f0f0] relative flex justify-center py-12 bg-cover bg-center bg-no-repeat">
                <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"></div>
                
                <div className="relative z-10 max-w-6xl px-4 w-full">
                    <div className="mx-auto grid items-center rounded-lg gap-6 md:p-6 lg:grid-cols-12 lg:gap-10 lg:p-12 xl:gap-12">

                        <div className="me-auto place-self-center lg:col-span-7 text-center lg:text-left">
                            <h1 className="mb-3 text-xl font-bold leading-snug tracking-tight  dark:text-white sm:text-2xl md:text-3xl lg:text-4xl">
                                UniverseEx <br />
                                A Exploração Espacial Consigo
                            </h1>
                            <p className="mb-6 text-sm text-black dark:text-gray-400 sm:text-base md:text-lg">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur dolores minima ullam eos quos, soluta vel id incidunt dolorem, assumenda perferendis earum voluptatum! In enim, voluptas aut labore sunt nam.
                            </p>
                            <p className="mb-6 text-sm text-black dark:text-gray-400 sm:text-base md:text-lg">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio veniam voluptatem temporibus, totam quisquam, aliquid repellat repudiandae saepe iste corporis voluptates, commodi cum ratione. Porro dolor quae similique accusantium ullam. 
                            </p>
                            
                            <Link 
                                href="/galeria" 
                                className="inline-flex items-center justify-center"
                            >
                                <button type="button" className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">
                                    VER MAIS
                                </button>
                            </Link>
                        </div>
                        
                        <div className="flex justify-center lg:col-span-5">
                            <Image 
                                className="object-contain" 
                                src="bg-universe.jpg" 
                                alt="Marte"
                                width={400}
                                height={400}
                                unoptimized 
                            />
                        </div>

                    </div>
                </div>
    
            </section>
        </section>
    )
}