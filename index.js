let n = 0;
let peopleInterval = setInterval(() => {
  if (n <= 50) {
    document.getElementById("people").innerText = `${n}+`;
    n++;
  } else {
    clearInterval(peopleInterval);
  }
}, 50);

let b = 0;
let likesInterval = setInterval(() => {
  if (b <= 350) {
    document.getElementById("likes").innerText = `${b}+`;
    b++;
  } else {
    clearInterval(likesInterval);
  }
}, 10);

let c = 0;
let hoursInterval = setInterval(() => {
  if (c <= 120) {
    document.getElementById("hours").innerText = `${c}+`;
    c++;
  } else {
    clearInterval(hoursInterval);
  }
}, 20);

function addProject() {
  let project = document.getElementById("projects");
  let newDiv = document.createElement("div");
  let newDiv2 = document.createElement("div2");
  newDiv.innerHTML = `
        <div class="bg-[#152232] rounded-lg overflow-hidden hover:scale-105 transition" id="JS">
                <img src="./img/Weather.png" alt="" class="w-full h-56 object-cover">
                <div class="p-5">
                    <h3 class="text-lg text-white font-semibold">Weather Forcast</h3>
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
        <div class="bg-[#152232] rounded-lg overflow-hidden hover:scale-105 transition" id="JS">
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


function JavaScript(){
   const div = document.getElementById("buttonContainer");

   
    const divContent = div.innerHTML;

   
    alert(divContent);

    console.log(divContent);
}