let myLeads = []

//myLeads = JSON.parse(myLeads)
//myLeads.push("www.google.com")
//myLeads = JSON.stringify(myLeads)
//console.log(typeof myLeads)

const inputEl = document.getElementById('input-el')
const inputBtn = document.getElementById('input-btn')
const myLeadsEl = document.getElementById('myLeads-el')
// 1. Store the delete button in a deleteBtn variable
const deleteBtn = document.getElementById('delete-btn')
// Get the leads from the localStorage - PS: JSON.parse()
// Store it in a variable, leadsFromLocalStorage
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
// 1. Grab the SAVE TAB button and store it in a tabBtn variable
const tabBtn = document.getElementById('tab-btn')

// 1. Check if leadsFromLocalStorage is truthy
// 2. If so, set myLeads to its value and call render()
if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}
/*const tabs = [
    {
        url: "https://www.linkedin.com/in/odia-okhiria/"
    }
]*/
// 2. Listen for clicks on tabBtn. Log Odia's LinkedIn URL to the console
tabBtn.addEventListener("click", function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})
// 2. Listen for double clicks on the delete button (google it!)
// 3. When clicked, clear localStorage, myLeads, and the DOM
deleteBtn.addEventListener("dblclick", function() {
    localStorage.clear()
    myLeads = []
    render(myLeads)
    window.location.reload()
})

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    // Clear out the input field "clearThis" function
    function clearThis(target) {
        target.value = ""
    }
    //pass existing inputEl to the clearThis function
    clearThis(inputEl)
    // Save the myLeads array to localStorage 
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
    // To verify that it works:
    console.log( localStorage.getItem("myLeads") )
})

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        let url = leads[i]
        if (!url.startsWith("https://")) {
            url = "https://" + url
        }
        listItems += 
        `
        <li>
            <a href=${url} target='_blank'>
            ${url}
            </a>
        </li>
        `
    }
    myLeadsEl.innerHTML = listItems
}

