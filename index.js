
const ul1 = document.getElementById("ul1");
const data = 'https://jsonplaceholder.typicode.com/posts';

async function test() {
  try {
    const res = await fetch(data);
    const datas = await res.json();

    // Clear old content
    ul1.innerHTML = "";

    // Loop through data
    datas.map((da) => {
      const li = document.createElement("li"); // create new li
      li.textContent =da.userId             // set text
      li.textContent = da.title; 
      ul1.appendChild(li);                    // add to ul
    });
  } catch (e) {
    console.error("Error:", e);
  }
}

test();
