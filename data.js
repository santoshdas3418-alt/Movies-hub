const movies = [
{title:"Avengers",genre:"Superhero",year:2024,rating:4.5,img:"https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"},
{title:"Batman",genre:"Action",year:2023,rating:4.2,img:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"},
{title:"Joker",genre:"Drama",year:2022,rating:4.8,img:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{title:"Inception",genre:"Sci-Fi",year:2024,rating:4.9,img:"https://tse2.mm.bing.net/th/id/OIP.b8WjJA8J2IJgblXaSliy3QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3"},
{title:"Titanic",genre:"Drama",year:2022,rating:4.7,img:"https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"},
{title:"Interstellar",genre:"Sci-Fi",year:2023,rating:4.9,img:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"},
{title:"Spider-Man",genre:"Superhero",year:2024,rating:4.6,img:"https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg"},
{title:"Thor",genre:"Superhero",year:2023,rating:4.1,img:"https://image.tmdb.org/t/p/w500/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg"},
{title:"Doctor Strange",genre:"Superhero",year:2024,rating:4.4,img:"https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"},
{title:"Black Panther",genre:"Superhero",year:2023,rating:4.6,img:"https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"},

{title:"Deadpool",genre:"Action",year:2024,rating:4.5,img:"https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg"},
{title:"John Wick",genre:"Action",year:2022,rating:4.7,img:"https://image.tmdb.org/t/p/w500/r17jFHAemzcWPPtoO0UxjIX0xas.jpg"},
{title:"Fast & Furious",genre:"Action",year:2024,rating:4.0,img:"https://image.tmdb.org/t/p/w500/2DyEk84XnbJEdPlGF43crxfdtHH.jpg"},
{title:"Mission Impossible",genre:"Action",year:2023,rating:4.6,img:"https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg"},
{title:"Gladiator",genre:"Drama",year:2023,rating:4.8,img:"https://tse4.mm.bing.net/th/id/OIP.I0PEBB28YJU8EionVaroPQHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3"},
{title:"The Godfather",genre:"Drama",year:2023,rating:5.0,img:"https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"},
{title:"Fight Club",genre:"Drama",year:2024,rating:4.9,img:"https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg"},
{title:"Shawshank",genre:"Drama",year:2022,rating:5.0,img:"https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"},

{title:"Parasite",genre:"Thriller",year:2022,rating:4.8,img:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"},
{title:"1917",genre:"Drama",year:2024,rating:4.6,img:"https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg"},
{title:"The Revenant",genre:"Drama",year:2023,rating:4.5,img:"https://th.bing.com/th/id/OIP.fC2uZZnvIhp1yKI5sjM4xwHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"},
{title:"Whiplash",genre:"Drama",year:2022,rating:4.7,img:"https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg"},
{title:"A Beautiful Mind",genre:"Drama",year:2024,rating:4.6,img:"https://image.tmdb.org/t/p/w500/zwzWCmH72OSC9NA0ipoqw5Zjya8.jpg"},

{title:"Jumanji",genre:"Comedy",year:2024,rating:4.2,img:"https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmr.jpg"},
{title:"The Mask",genre:"Comedy",year:2022,rating:4.5,img:"https://m.media-amazon.com/images/M/MV5BNDdmYzQzZTItZWExNC00YWNlLWFiZGItMTYxMzIwZjJkOTIxXkEyXkFqcGc@._V1_.jpg"},
{title:"Mr Bean",genre:"Comedy",year:2023,rating:4.3,img:"https://c8.alamy.com/comp/2JTCY2C/rowan-atkinson-poster-mr-beans-holiday-2007-2JTCY2C.jpg"},
{title:"Rush Hour",genre:"Comedy",year:2024,rating:4.4,img:"https://i.pinimg.com/736x/d3/3d/da/d33dda6c794ea25fec5cafda8f440549--rush-hour-movie-film.jpg"},
{title:"Johnny English",genre:"Comedy",year:2023,rating:4.1,img:"https://th.bing.com/th/id/OIP.c4asY5YvTN-JVhKhY_KZFgHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"}
];