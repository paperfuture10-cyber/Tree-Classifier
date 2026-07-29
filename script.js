const MODEL_URL = "./";

let model;
let maxPredictions;

const imageUpload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const predictBtn = document.getElementById("predictBtn");
const result = document.getElementById("result");

async function loadModel() {

    const modelURL = MODEL_URL + "model.json";
    const metadataURL = MODEL_URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);

    maxPredictions = model.getTotalClasses();
}

loadModel();

imageUpload.addEventListener("change", function(e){

    const file = e.target.files[0];

    if(!file) return;

    preview.src = URL.createObjectURL(file);

    preview.style.display="block";

    result.innerHTML="";

});

predictBtn.addEventListener("click", predict);

async function predict(){

    if(!preview.src){

        alert("Please choose an image.");
        return;

    }

    const prediction = await model.predict(preview);

    result.innerHTML="";

    prediction.sort((a,b)=>b.probability-a.probability);

    prediction.forEach(item=>{

        const percentage=(item.probability*100).toFixed(1);

        result.innerHTML += `

        <div class="resultItem">

            <div class="label">${item.className}</div>

            <div class="bar">

                <div class="fill" style="width:${percentage}%"></div>

            </div>

            <div class="percent">${percentage}%</div>

        </div>

        `;

    });

}