// Select DOM elements
const saveEl = document.getElementById("save-el")
const countEl = document.getElementById("count-el")
const incrementBtn = document.getElementById("increment-btn")
const saveBtn = document.getElementById("save-btn")
const resetBtn = document.getElementById("reset-btn")
const clearBtn = document.getElementById("clear-btn")

let count = 0

// 1. INCREMENT
incrementBtn.addEventListener("click", function() {
    count += 1
    countEl.textContent = count
})

// 2. SAVE
saveBtn.addEventListener("click", function() {
    // Creates string like " 5 - "
    let countStr = " " + count + " - "
    saveEl.textContent += countStr
    
    // Reset internal count to 0 after saving
    count = 0
    countEl.textContent = 0
})

// 3. RESET COUNT (Just the number)
resetBtn.addEventListener("click", function() {
    count = 0
    countEl.textContent = 0
})

// 4. CLEAR ALL (Wipes everything)
clearBtn.addEventListener("click", function() {
    // Reset Count
    count = 0
    countEl.textContent = 0
    
    // Reset Previous Entries Text
    saveEl.textContent = "Previous Entries: "
})