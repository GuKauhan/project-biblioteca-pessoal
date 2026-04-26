const titulos: string[] = ['O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O Nome do vento'];
const autores: string[] = ['J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss'];
const anos: number[] = [1937, 2008, 1949, 1899, 2007];
const paginas: number[] = [310, 464, 328, 256, 662];
const lido: boolean[] = [true, true, false, true, false];
const avaliacoes: number[] = [5, 4, 0, 5, 0];

function exibirBiblioteca(): void {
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

function totalLivros(): number {
    return titulos.length;
}

function percentualLidos(): number {
    const lidos = lido.filter(status => status === true).length;
    const total = totalLivros();
    return total > 0 ? (lidos / total) * 100 : 0;
}

function mediaAvaliacoes(): number {
    const notasValidas = avaliacoes.filter(nota => nota > 0);
    if (notasValidas.length === 0) return 0;
    
    const soma = notasValidas.reduce((acc, nota) => acc + nota, 0);
    return soma / notasValidas.length;
}

function totalPaginasLidas(): number {
    return paginas.reduce((acc, numPaginas, indice) => {
        return lido[indice] ? acc + numPaginas : acc;
    }, 0);
}

function exibirPorDecada(): void {
    console.log("\n=== EXIBIÇÃO POR DÉCADA ===");

    const agrupado: Record<string, string[]> = {};

    anos.forEach((ano: number, indice: number) => {
        const decada = `${Math.floor(ano / 10) * 10}s`;

        if (!agrupado[decada]) {
            agrupado[decada] = [];
        }

        agrupado[decada]!.push(titulos[indice]!);
    });

    for (const decada in agrupado) {
        const listaLivros = agrupado[decada];
        if (listaLivros) {
            console.log(`${decada}: ${listaLivros.join(", ")}`);
        }
    }
}

// chamar as funcoes

console.log("- INICIANDO DEMONSTRAÇÃO -");

// testa chama a biblioteca
console.log("\n>>> Estado Inicial:");
exibirBiblioteca();

// test Adição de Livros
console.log("\n>>> Adicionando novos livros...");
adicionarLivro("O Alquimista", "Paulo Coelho", 1988, 208);
adicionarLivro("Sapiens", "Yuval Noah Harari", 2011, 464);

// test marcar como lido
console.log("\n>>> Marcando 'Sapiens' como lido com nota 5...");
marcarComoLido(6, 5);

// Test Remover
console.log("\n>>> Removendo o livro no índice 2...");
removerLivro(2);

// Exibi a Biblioteca Atualizada
exibirBiblioteca();

// test Buscas e Filtros
console.log("\n>>> Buscando livros do autor 'Tolkien':");
const livrosTolkien = listarPorAutor("Tolkien");
console.log(livrosTolkien);

// Exibi as Estatísticas Finais
console.log("\n=== ESTATISTICAS ===");
console.log(`Total de livros: ${totalLivros()}`);
console.log(`Percentual lidos: ${percentualLidos().toFixed(2)}%`);
console.log(`Média de avaliações: ${mediaAvaliacoes().toFixed(2)}`);
console.log(`Total de páginas lidas: ${totalPaginasLidas()}`);

// 8. Classificação por Década
exibirPorDecada();

console.log("\n--- FIM DA DEMONSTRAÇÃO ---");