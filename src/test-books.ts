const query = "clean code";
const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`;

async function buscarLibro() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Error HTTP al consultar Google Books: ${response.status}`,
            );
        }

        const data: any = await response.json();
        const firstBook = data.items?.[0]?.volumeInfo;

        if (!firstBook) {
            console.log("No se encontraron resultados para:", query);
            return;
        }

        console.log({
            title: firstBook.title,
            authors: firstBook.authors,
            categories: firstBook.categories,
        });
    } catch (error) {
        console.error("Falló la petición:", error);
    }
}

buscarLibro();
