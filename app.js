let btn = document.querySelector("button");
let url = "http://universities.hipolabs.com/search?name=";
let inp = document.querySelector("input");
let ul = document.querySelector("#dataa");
let ul2 = document.querySelector("#countriess");
let ul3 = document.querySelector("#domainn");
let div1=document.querySelector(".data");
let div2=document.querySelector(".countries");
let div3=document.querySelector(".domain");
let name;
async function test() {
    try {
        let res = await axios.get(url + name)

        // console.log(res.data.name)
        for (let i = 0; i < res.data.length; i++) {
            let li = document.createElement("li");
            ul.appendChild(li);
            li.innerHTML += res.data[i].name

            let li2 = document.createElement("li");
            ul2.appendChild(li2);
            li2.innerHTML += res.data[i].country;

            let li3 = document.createElement("li");
            ul3.appendChild(li3);
            li3.innerHTML += res.data[i].domains;
        }

    } catch (err) {
        return (err)
    }
}
ul.addEventListener("click", (e) => {
    if (e.target.tagName == "LI") {
        e.target.style.color = "red";
    }
})
btn.addEventListener("click", () => {
    name = inp.value;
    inp.value = "";
    test();
})


