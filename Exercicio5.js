const booksByCategory = [
{
category:

"Romance"
,

books: [
{
title:
"O Sol Também é Uma Estrela"
,

author:
"Nicola Yoon"
,

},

{
title:
"O Noivo da Minha Melhor Amiga"
,

author:
"Emily Gin"
,

},
{
title:
"Orgulho e Preconceito"
,

author:

"Jane Austen"
,

},

],
}, {
category:

"Fantasia",

books: [
{
title:
"Harry Potter e a Pedra Filosofal"
,

author:
"J.K. Rowling"
,

},
{
title:
" O Hobbit "
,

author:
"J.R.R. Tolkien"
,

},
{
title:
"Eragon"
,

author:
"Christopher Paolini"
,

},
{
title:
"O Nome do Vento"
,

author:
"Patrick Rothfuss"
,

},

],
}, {
category:

"Suspense"
,

books: [
{
title:
"A Garota no Trem"
,

author:
"Paula Hawkins"
,

},
{
title:
"O Silêncio dos Inocente s"
,

author:
"Thomas Harris"
,

},

],
}, {

category:

"Ficção Científica"
,

books: [
{
title:
"Duna"
,

author:
"Frank Herbert"
,

},
{
title:
"Neuromancer"
,

author:
"William Gibson"
,

},
{
title:
"Fundação"
,

author:
"Isaac Asimov"
,

},
{
title:
"1984"
,
author:
"George Orwell"
,

},
{
title:
"O Fim da Infância",

author:
"Arthur C. Clarke"
,

},

],
},
]



function countBooksInCategory(categorias){
    const categoryCont = {}; // cria o objeto da resposta
    for (const categoria of categorias){ // loop que percorre toda a array
        const categoryName = categoria.category; //categoria atual
        
        const totalLivros = categoria.books.length //dentro da categoria atual, pega a quantidade de livros
        
        categoryCont[categoryName] = totalLivros;
    }
    return categoryCont
}

console.log(countBooksInCategory(booksByCategory))



