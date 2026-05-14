const element = React.createElement("h1", {id:"first" , className: "Asad1" , style : {backgroundColor : "blue" , fontsize : "30px" , color : "red"}} , "my name is asad");
const element2 = React.createElement("h2", {id:"second" , className: "Asad1" , style : {backgroundColor : "green" , fontsize : "20px" , color : "black"}} , "i love myself");
const div1 = React.createElement('div' , {} , [element , element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));


// Reactroot.render(element);
// Reactroot.render(element2);

Reactroot.render(div1);