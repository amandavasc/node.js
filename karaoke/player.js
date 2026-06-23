//script principal

const {sleep} = require('./utils');
const {Musica} = require('./musica');
const {Parte} = require('./parte')


const eyeTiger = new Musica('Eye Of The Tiger', 'Survivor Band');

eyeTiger.addParte(
    new Parte('Its the eye of the tiger \n ITS THE THRILL OF THE FIGHT \n Rising  up to the challenge of our rival \n And the last known survivor \n Stalks his prey in the night \n And hes watching us all With the eye of the tiger', 11000, 'eatrofe 1')
)

async function play() {
    try{
        console.log(eyeTiger.nome + 'por' + eyeTiger.artista)
    await sleep(2000);
    console.log('Esperou 2s');
    } catch (error) {

    }
}

play();