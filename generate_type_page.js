import { colours } from "./generate_index_page.js";

const allPokData = JSON.parse(Deno.readTextFileSync("./data.json"));

const htmlHead = `<html>
  <head>
    <title>Pokedex</title>
    <link rel="stylesheet" href="../format.css" />
    <link rel="stylesheet" href="../colors.css" />
  </head>
  <body>
    <div class="main">
      <div class="side-bar">
        <div class="nav">
          <a href="../index.html">all</a>
        </div>

        <div class="nav">
          <a href="grass.html">grass</a>
        </div>
        <div class="nav">
          <a href="poison.html">poison</a>
        </div>

        <div class="nav">
          <a href="fire.html">fire</a>
        </div>

        <div class="nav">
          <a href="flying.html">flying</a>
        </div>

        <div class="nav">
          <a href="water.html">water</a>
        </div>

        <div class="nav">
          <a href="bug.html">bug</a>
        </div>

        <div class="nav">
          <a href="normal.html">normal</a>
        </div>

        <div class="nav">
          <a href="ground.html">ground</a>
        </div>

        <div class="nav">
          <a href="fairy.html">fairy</a>
        </div>

        <div class="nav">
          <a href="fighting.html">fighting</a>
        </div>

        <div class="nav">
          <a href="electric.html">electric</a>
        </div>

        <div class="nav">
          <a href="psychic.html">psychic</a>
        </div>

        <div class="nav">
          <a href="rock.html">rock</a>
        </div>

        <div class="nav">
          <a href="ice.html">ice</a>
        </div>

        <div class="nav">
          <a href="dragon.html">dragon</a>
        </div>

        <div class="nav">
          <a href="ghost.html">ghost</a>
        </div>

        <div class="nav">
          <a href="dark.html">dark</a>
        </div>

        <div class="nav">
          <a href="steel.html">steel</a>
        </div>
      </div>
      <div class="cards">
       `;

const htmlEnd = `      </div>
    </div>
  </body>
</html>
`;

let htmlBody = "";

for (
  const type of [
    "grass",
    "poison",
    "fire",
    "flying",
    "water",
    "bug",
    "normal",
    "ground",
    "fairy",
    "fighting",
    "electric",
    "psychic",
    "rock",
    "ice",
    "dragon",
    "ghost",
    "dark",
    "steel",
  ]
) {
  htmlBody = "";
  for (const pokemon of allPokData) {
    if (pokemon.types.includes(type)) {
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
                  ${
        pokemon.types.map((x) => `<p class="${x}">${x}</p>`).join("")
      }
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
  }
  const fullPage = htmlHead + htmlBody + htmlEnd;

  Deno.writeTextFileSync(`type_pages/${type}.html`, fullPage);
}
