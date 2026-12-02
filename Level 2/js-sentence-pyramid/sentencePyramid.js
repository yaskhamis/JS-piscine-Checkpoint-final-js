//function sentencePyramid(sentence) {
//  const words = sentence.split(' ')
//  for (let i = 1; i <= words.length; i++) {
//    console.log(words.slice(0, i).join(' '))
//  }
//}

function sentencePyramid(sentence) {
    const word = sentence.split(' ')
    const res = []
    for (let j = 0; j < word.length;j++){
        if (word[j].length > 0){
            res.push(word[j])
        }
    }
    for (let i = 1; i<= res.length;i++){
        console.log(res.slice(0,i).join(' '))
    }
}

sentencePyramid("   Doms   Day   "); // the case from the checkpoint
sentencePyramid("This is a simple sentence pyramid")
