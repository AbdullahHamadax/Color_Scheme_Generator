const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  const color = document.querySelector("input").value.slice(1);
  const colorMode = document.querySelector("select").value;
  console.log(color, colorMode);

  fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${colorMode}`)
    .then((res) => res.json())
    .then((data) => {
      document.querySelector("#box-container").innerHTML = data.colors
        .map((color) => {
          return `
    <div class="flex flex-col items-center flex-1 h-full">
        <div
          class="w-full h-full cursor-pointer transition hover:scale-[1.05] relative hover:z-10 rounded-lg shadow-lg"
          style="background-color:${color.hex.value}"
        ></div>
        <p class="mt-2 font-mono text-[#D5D4D8]">${color.hex.value}</p>
     </div>`;
        })
        .join("");
    });
});
