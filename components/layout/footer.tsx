export default function Footer() {
    return (
        <footer className="bg-[#000000c4] text-white py-12">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                {/* Logo e descrição */}
                <div className="max-w-md">
                    <h2 className="text-2xl font-bold mb-4">UniverseEx</h2>
                    <p className="text-gray-300 text-sm">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut,
                        architecto? Itaque quisquam provident similique voluptatum est vero,
                        nemo illo ipsum officiis ratione quis cupiditate ab exercitationem
                        aperiam hic ipsa. Blanditiis?
                    </p>
                </div>

                {/* Redes sociais */}
                <div className="flex flex-col items-start md:items-end gap-4">
                    <h3 className="font-semibold mb-2">Siga-nos</h3>
                    <div className="flex gap-4">
                        <a
                            href="#"
                            className="hover:text-gray-400 transition"
                            aria-label="Instagram"
                        >
                            {/* ícone do Instagram */}
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.97.24 2.43.403a4.92 4.92 0 0 1 1.77 1.04 4.92 4.92 0 0 1 1.04 1.77c.162.46.347 1.26.403 2.43.058 1.27.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.403 2.43a4.92 4.92 0 0 1-1.04 1.77 4.92 4.92 0 0 1-1.77 1.04c-.46.162-1.26.347-2.43.403-1.27.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.43-.403a4.92 4.92 0 0 1-1.77-1.04 4.92 4.92 0 0 1-1.04-1.77c-.162-.46-.347-1.26-.403-2.43C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.056-1.17.24-1.97.403-2.43a4.92 4.92 0 0 1 1.04-1.77 4.92 4.92 0 0 1 1.77-1.04c.46-.162 1.26-.347 2.43-.403C8.416 2.212 8.8 2.2 12 2.2zm0 1.8c-3.16 0-3.53.012-4.77.07-1.07.05-1.65.24-2.04.403a3.12 3.12 0 0 0-1.13.73 3.12 3.12 0 0 0-.73 1.13c-.162.39-.353.97-.403 2.04-.058 1.24-.07 1.61-.07 4.77s.012 3.53.07 4.77c.05 1.07.24 1.65.403 2.04.16.43.37.8.73 1.13.33.33.7.57 1.13.73.39.162.97.353 2.04.403 1.24.058 1.61.07 4.77.07s3.53-.012 4.77-.07c1.07-.05 1.65-.24 2.04-.403a3.12 3.12 0 0 0 1.13-.73 3.12 3.12 0 0 0 .73-1.13c.162-.39.353-.97.403-2.04.058-1.24.07-1.61.07-4.77s-.012-3.53-.07-4.77c-.05-1.07-.24-1.65-.403-2.04a3.12 3.12 0 0 0-.73-1.13 3.12 3.12 0 0 0-1.13-.73c-.39-.162-.97-.353-2.04-.403-1.24-.058-1.61-.07-4.77-.07zm0 3.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zm0 1.8a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6zm6.4-2.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z" />
                            </svg>
                        </a>
                    </div>
                </div>
        </div>
        </footer>
    );
}
