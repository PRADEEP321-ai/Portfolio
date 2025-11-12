let n = 0;
setInterval(() => {
  if (n <= 50) {
    document.getElementById("people").innerText = `${n}+`;
    n++;
  }
  clearInterval();
}, 0);

let b = 0;
setInterval(() => {
  if (b <= 350) {
    document.getElementById("likes").innerText = `${b}+`;
    b++;
  }
  clearInterval();
}, 0);

let c = 0;
setInterval(() => {
  if (c <= 120) {
    document.getElementById("hours").innerText = `${c}+`;
    c++;
  }
  clearInterval();
}, 0);

function addProject() {
  let project = document.getElementById("projects");
  let newDiv = document.createElement("div");
  let newDiv2 = document.createElement("div2");
  newDiv.innerHTML = `
        <div class="bg-[#152232] rounded-lg overflow-hidden hover:scale-105 transition">
                <img src="./img/Weather.png" alt="" class="w-full h-56 object-cover">
                <div class="p-5">
                    <h3 class="text-lg text-white font-semibold">Home Furniture</h3>
                    <p class="text-gray-400 text-white text-sm mb-3">Operations Management</p>
                    <div class="flex flex-wrap gap-2">
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">HTML, CSS</span>
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">BOOTSTRAP</span>
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">JavaScript</span>
                    </div>
                </div>
            </div>

       

      `;


  newDiv2.innerHTML = `
        <div class="bg-[#152232] rounded-lg overflow-hidden hover:scale-105 transition">
                <img src="img/petcare .png" alt="" class="w-full h-56 object-cover">
                <div class="p-5">
                    <h3 class="text-lg text-white font-semibold">PetCare Website</h3>
                    <p class="text-gray-400 text-white text-sm mb-3">Taking Care of pets</p>
                    <div class="flex flex-wrap gap-2">
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">HTML, CSS</span>
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">BOOTSTRAP</span>
                        <span class="text-xs text-blue-500 bg-gray-700 px-2 py-1 rounded-full">JavaScript</span>
                    </div>
                </div>
            </div>

       

      `;
  project.append(newDiv);
  project.append(newDiv2);
}


