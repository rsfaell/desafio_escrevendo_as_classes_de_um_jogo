class hero{
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

attack() {
    let attack;

switch (this.type.toLowerCase()){
    case 'wizard':
        attack = 'magic'
        break
    case 'warrior':
        attack = 'sword'
        break
    case 'monk':
        attack = 'martial arts'
        break
    case 'ninja':
        attack = 'shuriken'
        break
    default:
        attack = 'generic attack'
    }

    console.log(`${this.type} attacks with ${attack}!`);
    }
}

wizard = new hero("Rafael", 38, "wizard");
warrior = new hero("Felipe", 13, "warrior");
monk = new hero("Fernanda", 35, "monk");
ninja = new hero("Helena", 4, "ninja");


wizard.attack();
warrior.attack();
monk.attack();
ninja.attack();