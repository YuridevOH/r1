class Personagem {
    constructor(nome, codinome, armaP, armaS, velocidade, forca, resistencia) {
        Object.assign(this, { nome, codinome, armaP, armaS, velocidade, forca, resistencia });
    }

    descricao() {
        return `[${this.codinome}] Atributos -> Força: ${this.forca} | Vel: ${this.velocidade} | Res: ${this.resistencia}`;
    }
}

const personagens = [
    new Personagem("Steve Rogers", "Capitão América", "Escudo", "", 85, 75, 80),
    new Personagem("Tony Stark", "Homem de Ferro", "Armadura", "Lasers", 90, 80, 85),
    new Personagem("Thor Odinson", "Thor", "Stormbreaker", "Mjolnir", 80, 100, 95),
    new Personagem("Bruce Banner", "Hulk", "Punhos", "", 60, 100, 100),
    new Personagem("Thanos", "Titã Louco", "Manopla", "Espada", 70, 95, 95)
];

function compararTodos(lista) {
    const atributos = ["forca", "velocidade", "resistencia"];

    for (let i = 0; i < lista.length; i++) {
        for (let j = i + 1; j < lista.length; j++) {
            const p1 = lista[i], p2 = lista[j];
            console.log(`\n⚔️  ${p1.codinome} vs ${p2.codinome}`);

            atributos.forEach(attr => {
                const label = attr.charAt(0).toUpperCase() + attr.slice(1);
                if (p1[attr] > p2[attr]) {
                    console.log(`   > ${label}: Venceu ${p1.codinome} (${p1[attr]} vs ${p2[attr]})`);
                } else if (p2[attr] > p1[attr]) {
                    console.log(`   > ${label}: Venceu ${p2.codinome} (${p2[attr]} vs ${p1[attr]})`);
                } else {
                    console.log(`   > ${label}: Empate (${p1[attr]})`);
                }
            });
        }
    }
}

// Execução
console.log("=== LISTA DE PERSONAGENS ===");
personagens.forEach(p => console.log(p.descricao()));
compararTodos(personagens);

// 🔎 EASTER EGG:
//https://wwẉ.clonacartao.com