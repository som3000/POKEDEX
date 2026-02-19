const allPokData = JSON.parse(Deno.readTextFileSync("./data.json"));

export const colours = {
  grass: "mediumseagreen",
  poison: "mediumpurple",
  fire: "goldenrod",
  flying: "steelblue",
  water: "dodgerblue",
  bug: "brown",
  normal: "gray",
  ground: "peru",
  fairy: "hotpink",
  fighting: "crimson",
  electric: "hsl(51deg 73% 50%)",
  psychic: "orange",
  rock: "dimgray",
  ice: "darkcyan",
  dragon: "mediumaquamarine",
  ghost: "black",
  dark: "slategray",
  steel: "steelblue",
  all: "dimgray",
};

const htmlHead = `<html>
  <head>
    <title>Pokedex</title>
    <link rel="stylesheet" href="format.css" />
    <link rel="stylesheet" href="colors.css"/>
  </head>
  <body>
    <div class="main">
      <div class="side-bar">
        <div class="nav">
          <a href="index.html">all</a>
        </div>

        <div class="nav">
          <a href="type_pages/grass.html">grass</a>
        </div>
        <div class="nav">
          <a href="type_pages/poison.html">poison</a>
        </div>

        <div class="nav">
          <a href="type_pages/fire.html">fire</a>
        </div>

        <div  class="nav">
          <a href="type_pages/flying.html">flying</a>
        </div>

        <div  class="nav">
          <a href="type_pages/water.html">water</a>
        </div>

        <div  class="nav">
          <a href="type_pages/bug.html">bug</a>
        </div>

        <div  class="nav">
          <a href="type_pages/normal.html">normal</a>
        </div>

        <div  class="nav">
          <a href="type_pages/ground.html">ground</a>
        </div>

        <div  class="nav">
          <a href="type_pages/fairy.html">fairy</a>
        </div>

        <div  class="nav">
          <a href="type_pages/fighting.html">fighting</a>
        </div>

        <div  class="nav">
          <a href="type_pages/electric.html">electric</a>
        </div>

        <div  class="nav">
          <a href="type_pages/psychic.html">psychic</a>
        </div>

        <div  class="nav">
          <a href="type_pages/rock.html">rock</a>
        </div>

        <div  class="nav">
          <a href="type_pages/ice.html">ice</a>
        </div>

        <div  class="nav">
          <a href="type_pages/dragon.html">dragon</a>
        </div>

        <div  class="nav">
          <a href="type_pages/ghost.html">ghost</a>
        </div>

        <div  class="nav">
          <a href="type_pages/dark.html">dark</a>
        </div>

        <div  class="nav">
          <a href="type_pages/steel.html">steel</a>
        </div>
      </div>
      <div class="cards">`;

const htmlEnd = `      </div>
    </div>
  </body>
</html>
`;

let htmlBody = "";

for (const pokemon of allPokData) {
  htmlBody += `<div class="card">
          <div class="image-container" style="background-image: linear-gradient(${
    colours[pokemon.types[0]]
  }, ${(colours[pokemon.types[1]] || "white")})">
            <img
              src=${pokemon.image}
            />
          </div>
          <div class="card-header">
            <div class="pok-name">${pokemon.name}</div>
            <div class="types ">
              ${pokemon.types.map((x) => `<p class="${x}">${x}</p>`).join("")}
            </div>
          </div>
          <table>
            <tbody>
              <tr>
                <td style="text-align: left">weight</td>
                <td style="text-align: right">${pokemon.weight}</td>
              </tr>
              <tr>
                <td style="text-align: left">base XP</td>
                <td style="text-align: right">${pokemon.base_experience}</td>
              </tr>
              <tr>
                <td style="text-align: left">hP</td>
                <td style="text-align: right">${pokemon.hp}</td>
              </tr>
              <tr>
                <td style="text-align: left">attack</td>
                <td style="text-align: right">${pokemon.attack}</td>
              </tr>
              <tr>
                <td style="text-align: left">defense</td>
                <td style="text-align: right">${pokemon.defense}</td>
              </tr>
              <tr>
                <td style="text-align: left">speed</td>
                <td style="text-align: right">${pokemon.speed}</td>
              </tr>
            </tbody>
          </table>
        </div>`;
}

const fullPage = htmlHead + htmlBody + htmlEnd;

Deno.writeTextFileSync("./index.html", fullPage);
