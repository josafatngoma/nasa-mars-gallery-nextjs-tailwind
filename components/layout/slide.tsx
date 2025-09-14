import Image from "next/image";
import Link from "next/link";

export default function Slide() {
    return(
        <section className="bg-[#000000af] px-4 py-6 antialiased md:py-8 lg:py-10">
            <div className="mx-auto grid items-center rounded-lg gap-6 md:p-6 lg:grid-cols-12 lg:gap-10 lg:p-12 xl:gap-12">
                <div className="flex justify-center lg:col-span-5">
                    <Image 
                        className="object-contain" 
                        src="marte.png" 
                        alt="Marte"
                        width={400}
                        height={400}
                        unoptimized 
                    />
                </div>

                <div className="me-auto place-self-center lg:col-span-7 text-center lg:text-left">
                    <h1 className="mb-3 text-xl font-bold leading-snug tracking-tight text-white dark:text-white sm:text-2xl md:text-3xl lg:text-4xl">
                        UniverseEx disponibiliza  <br />
                        Imagens capturadas em Marte
                    </h1>
                    <p className="mb-6 text-sm text-white dark:text-gray-400 sm:text-base md:text-lg">
                        Visualiza, busca e filtra gratuitamente imagens capturadas pelos Rovers da NASA em Marte. 
                    </p>
                    
                    <Link href="/galeria" className="inline-flex items-center justify-center">
                        <div className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-6 py-4.5 text-center me-2 mb-2">
                            ACESSAR GALERIA
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    )
}