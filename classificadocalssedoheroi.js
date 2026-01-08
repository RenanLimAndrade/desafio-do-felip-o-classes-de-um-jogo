class CharacterTraits {

    constructor(name, age, type){
        this.name = name
        this.age = age
        this.type = type
    }

    toAttack(){
        let attack ="";

        switch(this.type){
            case "Guerreiro":
            attack = "espada";
            break;

            case "Mago":
            attack = "magia";
            break;

            case "Monge":
            attack = "artes marciais";
            break;

            case "Ninja":
            attack = "shuriken";
            break;

           
        }

    	console.log(`O ${this.name} atacou usando ${attack}`)
    }
}


let characterName = ["Leônidas", "Gandalf", "Dalai Lama", "Kakashi Hatake"];
let characterAge = [26, 30, 45, 20];
let characterType = ["Guerreiro", "Mago", "Monge", "Ninja"];

callCharacterTraits(characterName, characterAge, characterType);

function callCharacterTraits(name, age, type){

    for (i = 0; i < name.length ; i++){

        let characterAttributes = new CharacterTraits(name[i],age[i],type[i]);

        characterAttributes.toAttack()
        
    }
}
