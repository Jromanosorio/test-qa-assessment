// JAVIER ROMAN OSORIO

const case1 = []
const case2 = [
  {
    index: 1,
    note: "do",
    properties: {
      duration: 1 / 4,
    },
  },
  {
    index: 2,
    note: "mi",
    properties: {
      duration: 1 / 2,
    },
  },
  {
    index: 3,
    note: "sol",
    properties: {
      duration: 1 / 4,
    },
  },
];


const durationToString = (duration) => {

    let str = ''

    switch(duration){
        case 1:
            str = '1'
            break;
        case 1/2:
            str = '1/2'
            break;
        case 1/4: 
            str = '1/4'
            break;
        case 1/8:
            str = '1/8'
            break;
        case 1/16:
            str = '1/16'
            break;
    }

    return str
}

const isValidNota = (nota) => {
  return (
    typeof nota === "object" &&
    nota !== null &&
    typeof nota.index === "number" &&
    typeof nota.note === "string" &&
    typeof nota.properties === "object" &&
    typeof nota.properties.duration === "number"
  )
}

const song = (notas) => {

    if(notas.length == 0) {
        return 'Error: No se encontraron notas'
    }

    for(let i = 0; i < notas.length; i++) {
        if(!isValidNota(notas[i])){
            return 'Error: hay una nota invalida'
        }
    }

    let notasSorted = notas.sort((first, next) => first.index - next.index)

    let resultDurationString = []
    let resultNotasString = []
    let sum = 0

    for(let i = 0; i < notasSorted.length; i++) {
        sum += notasSorted[i].properties.duration

        resultDurationString.push(durationToString(notasSorted[i].properties.duration).padEnd(5, " "))
        resultNotasString.push(notasSorted[i].note.padEnd(5, " "))
    }

    if(sum != 1){
        return 'Error: La suma de la duracion es diferente de 1'
    }

    return '| ' + resultDurationString.join(' | ')  + '|' + '\n'  + '| ' + resultNotasString.join(' | ')  + '|' 
}

console.log('Caso 1: ')
console.log(song(case1))

console.log('Caso 2: ')
console.log(song(case2))