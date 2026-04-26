const titulos: string[] = ['O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O Nome do vento'];
const autores: string[] = ['J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss'];
const anos: number[] = [1937, 2008, 1949, 1899, 2007];
const paginas: number[] = [310, 464, 328, 256, 662];
const lido: boolean[] = [true, true, false, true, false];
const avaliacoes: number[] = [5, 4, 0, 5, 0];

function exibirBliblioteca(): void {
    console.log('-- MINHA BIBLIOTECA --');
    titulos.forEach((titulo, i) => {
        const status = lido[i] ? `LIDO (${avaliacoes[i]}/5)` : "PENDENTE";
        console.log(`${i + 1}. "${titulo}" (${anos[i]}) - ${autores[i]} - ${paginas[i]} pag - ${status}`);
    });
}

function adicionarLivro(titulo: string, autor: string, ano: number, pags: number): void {
    if (ano > 0 && pags > 0) {
        titulos.push(titulo);
        autores.push(autor);
        anos.push(ano);
        paginas.push(pags);
        lido.push(false);
        avaliacoes.push(0);
    }
}

function removerLivro(indice: number): void {
    if (indice >= 0 && indice < titulos.length) {
        titulos.splice(indice, 1);
        autores.splice(indice, 1);
        anos.splice(indice, 1);
        paginas.splice(indice, 1);
        lido.splice(indice, 1);
        avaliacoes.splice(indice, 1);
    }
}

function listarPorAutor(autorBusca: string): string[] {
    return autores
        .map((autor, i) => (autor.toLowerCase().includes(autorBusca.toLowerCase()) ? titulos[i] : null))
        .filter((t): t is string => t !== null);
}

function marcarComoLido(indice: number, nota: number): void {
    if (indice >= 0 && indice < lido.length && nota >= 1 && nota <= 5) {
        lido[indice] = true;
        avaliacoes[indice] = nota;
    }
}

const percentualLidos = (): string => ((lido.filter(v => v).length / titulos.length) * 100).toFixed(2);

const mediaAvaliacoes = (): number => {
    const lidos = avaliacoes.filter((_, i) => lido[i]);
    return lidos.reduce((acc, val) => acc + val, 0) / lidos.length;
};

function exibirPorDecada(): void {
    // Lógica para agrupar anos por Math.floor(ano / 10) * 10
}
exibirBliblioteca();