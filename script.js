let questions = [];
let currentQuestion = 0;
let score = 0;




function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}




function loadQuiz() {

    currentQuestion = 0;
    score = 0;

    fetch("otazky.json")

        .then(response => response.json())

        .then(data => {

            questions = shuffle([...data.questions]);

            questions = questions.slice(0, 10);

            showQuestion();

        })

        .catch(error => {

            console.error("Chyba při načítání otázek:", error);

            document.getElementById("question").textContent =
                "Nepodařilo se načíst otázky. Zkontroluj konzoli (F12).";

        });
}




function showQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("score").textContent =
        `Otázka ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("btn0").textContent =
        q.options[0];

    document.getElementById("btn1").textContent =
        q.options[1];

    document.getElementById("btn2").textContent =
        q.options[2];
}



function answer(index) {

    const q = questions[currentQuestion];

    if (index === q.correct) {

        document.body.style.backgroundColor = "lightgreen";

        score++;

    } else {

        document.body.style.backgroundColor = "lightcoral";

    }


    setTimeout(() => {

        document.body.style.backgroundColor = "";

        currentQuestion++;


        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            finishQuiz();

        }

    }, 1000);
}



function finishQuiz() {

    document.getElementById("question").textContent =
        "Kvíz dokončen!";

    document.getElementById("score").textContent =
        `Tvoje skóre: ${score} / ${questions.length}`;


    document.getElementById("btn0").style.display = "none";
    document.getElementById("btn1").style.display = "none";
    document.getElementById("btn2").style.display = "none";


    document.getElementById("restart").style.display =
        "block";
}




function restartQuiz() {

    document.getElementById("restart").style.display =
        "none";

    document.getElementById("btn0").style.display =
        "block";

    document.getElementById("btn1").style.display =
        "block";

    document.getElementById("btn2").style.display =
        "block";


    loadQuiz();
}



loadQuiz();