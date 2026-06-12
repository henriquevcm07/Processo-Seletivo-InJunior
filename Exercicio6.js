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




function authors(array){
    autores = [] //lista com os autores
    for (const categoria of array){ // percorre todas as categorias
        for (const livro of categoria.books){ //percorre os livros de cada categoria
            if(!autores.includes(livro.author)){    //checa se o autor atual já está na lista  
                autores.push(livro.author)  //se não estiver, adiciona a resposta
            }       
    }}
    return autores
}

console.log(authors(booksByCategory))