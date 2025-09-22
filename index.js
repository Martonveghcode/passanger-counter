let countEl = document.getElementById("count-el")
let count = 0
let saveEl = document.getElementById("save-el")

function increment() {
    // Change this to use the plus equal technique you've learned
    count += 1
    countEl.textContent = count
}

function save() {
    let a = count + " -"
    saveEl.textContent += a 
    if (a = 3) {
        count = 0
    }
    

 


    console.log(count)
}

