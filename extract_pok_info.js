const info = [];
const limit = Deno.args[0] || 1000;
for(let i = 1; i <= limit; i++){
  const data = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}/`);
  const a = await data.json();
  const pokInfo = { types: [] };

  for (const key of ["base_experience", "weight", "name"]) {
    pokInfo[key] = a[key];
  }
  
  for (const stat of a.stats) {
    if (["speed", "defense", "attack", "hp"].includes(stat.stat.name)) {
      pokInfo[stat.stat.name] = stat.base_stat;
    }
  }
  
  for (const obj of a.types) {
    pokInfo.types.push(obj.type.name);
  }

  pokInfo.image = a.sprites.other['official-artwork'].front_default;

  console.log(pokInfo);
  info.push(pokInfo);
}

Deno.writeTextFileSync("./data.json", JSON.stringify(info))
