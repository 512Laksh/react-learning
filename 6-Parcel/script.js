import user from "./data"
import React from "react"
import ReactDOM from "react-dom/client"


console.log("rom rom bhaiyon")
console.log(ReactDOM)
const h2 = React.createElement('h1',{}, 'parcel')
const root = ReactDOM.createRoot(document.querySelector("#root"))
root.render(h2)
console.log(user)