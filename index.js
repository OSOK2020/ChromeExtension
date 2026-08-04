let myLeads = []
const inputEl = document.getElementById('input-el')
const inputBtn = document.getElementById('input-btn')
const myLeadsEl = document.getElementById('myLeads-el')

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    // Clear out the input field
    function clearThis(target) {
        target.value = ""
    }
    clearThis(inputEl)
    renderLeads()
})


function renderLeads() {
    let listItems = ""
    for (let i = 0; i < myLeads.length; i++) {
        let url = myLeads[i]
        if (!url.startsWith("https://")) {
            url = "https://" + url
        }
        //listItems += "<li>" + "<a href='" + url + "' target=" + "'_blank'>" + myLeads[i] + "</a>" + "</li>"
       
        listItems += 
        `
        <li>
            <a href=${url} target='_blank'>
            ${url}
            </a>
        </li>
        `

        //const li = document.createElement('li')
        //li.textContent = myLeads[i]
        //myLeadsEl.append(li)
    }
    myLeadsEl.innerHTML = listItems
}

