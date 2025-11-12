


//  fonction qui compte le nombre de caractères dans une chaîne de caractères.

function count(tacko){
    return tacko.length;
}

console.log(count,('TaCKO'));

// fonction qui met en majuscule la première lettre de chaque mot d’une phrase.

function maj(s){
    return s.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

console.log(maj('redrum'));

// trouver le max d'un tableau:

function max(array){
    let max = array[0];
    for(let i = 1; i<array.length; ++i){
        max = (max > array[i]? max : array[i])
    }
    return max 
}

let example = [1,4,76,10];

console.log(max(exemple));


// trouver le min d'un tableau:

function min(array){
    let min = array[0];
    for(let i = 1; i < array.length; ++i){
        min = (min < array[i]? min : array[i]);
    }
    return min;
}

let example = [1,4,76,10];

console.log(min(exemple));


// trouver la somme d'un tableau:


    let tab = [1,2,5,7,90];
       let sum = 0;
    
    for (let i = 0; i < tab.length; ++i){
        
     sum += tab[i];
     
    }

 console.log(sum);


// filtrer les elements d'un tableau :


function filtrer(array) {
    let resultat = [];
    for (let i = 0; i < array.length; i++) {
        if (array[i] < 5) {
            resultat.push(array[i]);
        }
    }
    return resultat;
}

let exemple = [1, 4, 76, 10];
console.log(filtrer(exemple)); 

// factoriel d'un element : 

function factoriel(n){
    let x = 1;
    for (let i = 2; i<=n; i++) x *=i;

}
console.log(factoriel(10));

// Créez une fonction pour vérifier si un nombre est premier ou non:

function nbrPremier(nbr) {
  for(var i = 2; i < nbr; i++)
    if(nbr%i === 0) return false;
  return nbr > 1;
}

console.log(nbrPremier(2));


// fibonacci number :

function fibonacci(n){
    if (n <=0){
        return 0;
    }else if (n ==1){
        return 1;
    }else{
        return fibonacci(n-1);
    }
}

console.log(fibonacci(3));


