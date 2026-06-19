function reverseAlphabet(str: string): string {

    const letters = str
        .replace(/[0-9]/g, '')
        .split('')
        .reverse()
        .join('');


    const numbers = str.match(/[0-9]/g)?.join('') || '';


    return letters + numbers;
}


console.log(
    reverseAlphabet("NEGIE1")
);

function longest(sentence:string): string {

    const words = sentence.split(' ');


    let longestWord = "";


    for(const word of words){

        if(word.length > longestWord.length){

            longestWord = word;

        }

    }


    return longestWord;
}


console.log(
    longest(
      "Saya sangat senang mengerjakan soal algoritma"
    )
);

function countQuery(
    input:string[],
    query:string[]
)
{

    return query.map(item => {

        return input.filter(
            data => data === item
        ).length;

    });

}


console.log(

countQuery(

[
 'xc',
 'dz',
 'bbb',
 'dz'
],

[
 'bbb',
 'ac',
 'dz'
]

)

);


function diagonalDifference(
    matrix:number[][]
):number{


    let diagonal1 = 0;

    let diagonal2 = 0;


    for(
        let i=0;
        i<matrix.length;
        i++
    ){

        diagonal1 += matrix[i]?.[i] ?? 0;


        diagonal2 +=
matrix[i]?.[matrix.length - i - 1] ?? 0;

    }


    return Math.abs(
        diagonal1-diagonal2
    );

}


console.log(

diagonalDifference(

[
 [1,2,0],
 [4,5,6],
 [7,8,9]
]

)

);