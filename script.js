function desabilitarOptions(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => {
        if (!option.checked){
            option.disabled = true;
        }
    })
}

function playSound(){
   let clickSound = document.getElementById('selecionaSom');
   clickSound.play();
}

function submitQuiz(){
    let respostasCorretas = {
        q1: 'B',
        q2: 'A',
        q3: 'E',
        q4: 'C',
        q5: 'D',
        q6: 'B',
        q7: 'C',
        q8: 'A',
        q9: 'E',
        q10: 'B'

    };
    const form = document.getElementById('quiz-form');
    let score = 0;

    for (key in respostasCorretas){
        let respostaUsuario = form.elements[key].value;
        if (respostaUsuario === respostasCorretas[key]){
            score++;
        }
    }
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

    if (score === 10){
        const venceuSom = document.getElementById('venceuSom');
        venceuSom.play();
    }
    else{
        const perdeuSom = document.getElementById('perdeuSom');
        perdeuSom.play();
    }

    document.getElementById('resetButton').disabled = false
    document.getElementById('submitQuizId').disabled = true;
}

function resetQuiz(){
   const form = document.getElementById('quiz-form');
   form.reset();

   let options = document.querySelectorAll('input[type="radio"]');
   options.forEach(option =>{
     option.disabled = false;
   })

   const resultado = document.getElementById('resultado');
   resultado.innerHTML = '';

   document.getElementById('submitQuizId').disabled = false;
   document.getElementById('resetButton').disabled = true;

}




