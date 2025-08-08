// !Please don't dis-comment this 
// const button = document.querySelector("#btn")
// const text = document.querySelector("#text")
// let array = []

// function clicked() {
//     for (let i = 0; i < 101; i++) {
//         array.push(i)
//         i += i
//     }
//     console.log(array)
// }

// button.addEventListener("click", clicked)

// const box = document.querySelector("#box")
// const input = document.querySelector("#no")
// const button = document.querySelector("#btn")
// const text = document.querySelector("#text")
// const array = []

// function primeNumberDetector() {
//     var a = input.valueAsNumber
//     for (let i = 0; i < (a-1); i++) {
//         const element = array.push(i);
//         console.log(element)
//     }
// }

// button.addEventListener("click", primeNumberDetector)

// for (let i = 100; i > 0; i--) {
//     console.log(i)
// }

const btn = document.querySelector("#btn")

function primeNumberDetector() {
    const text = document.querySelector("#no")
    const textValue = text.valueAsNumber
    const newValue = textValue/2

    if (textValue==1) {
        return "It is not a prime number."
    } else if (textValue==2) {
        return "It is a prime number."
    } else if (textValue==0 || textValue<0) {
        return "Please enter a positive integer."
    } else if (textValue>2) {
        function primeNumberChecker(num) {
            for (let x = 2; x <= newValue; x++) {
                if (textValue%x==0) {
                    return "It is not a prime number."
                }
            }
            return "It is a prime number."
        }
        
        const result = primeNumberChecker(textValue)
        return result
    }
}

btn.addEventListener("click", () => {
    const result = primeNumberDetector();
    document.getElementById("text").textContent = result;
    console.log(result)
});

