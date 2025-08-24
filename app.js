// --- Config ---
const DOG_API = "https://dog.ceo/api/breeds/image/random";

// Utilidades
function spinner() {
  return `<div class="w-full flex justify-center py-10">
    <div class="h-8 w-8 border-4 border-slate-300 border-t-indigo-500 rounded-full animate-spin"></div>
  </div>`;
}
function cardImg(src){
  return `<div class="card animate__animated animate__fadeInUp">
    <img src="${src}" alt="Dog" class="w-full h-56 object-cover rounded-xl"/>
  </div>`;
}

// Home: preview
const preview = document.getElementById("preview");
const btnPreview = document.getElementById("btn-preview");
async function cargarPreview(){
  if (!preview) return;
  preview.innerHTML = spinner();
  try{
    const r = await fetch(DOG_API);
    const d = await r.json();
    preview.innerHTML = cardImg(d.message);
  }catch(e){
    preview.innerHTML = `<p class="text-red-600">Error cargando imagen.</p>`;
    console.error(e);
  }
}
if (btnPreview){ btnPreview.addEventListener("click", cargarPreview); }
if (preview){ cargarPreview(); } // primer acercamiento a la API

// Página API: una o seis
const btnUno = document.getElementById("btn-uno");
const btnSeis = document.getElementById("btn-seis");
const galeria = document.getElementById("galeria");
const estado = document.getElementById("estado");

async function cargarN(n=1){
  if (!galeria) return;
  galeria.innerHTML = spinner();
  estado.textContent = "Cargando…";
  try{
    const peticiones = Array.from({length:n}, ()=> fetch(DOG_API).then(r=>r.json()));
    const resultados = await Promise.all(peticiones);
    galeria.innerHTML = resultados.map(x => cardImg(x.message)).join("");
    estado.textContent = `Mostrando ${n} imagen${n>1?"es":""}`;
  }catch(e){
    galeria.innerHTML = `<p class="text-red-600">No se pudo cargar.</p>`;
    estado.textContent = "";
    console.error(e);
  }
}
if (btnUno){ btnUno.addEventListener("click", ()=>cargarN(1)); }
if (btnSeis){ btnSeis.addEventListener("click", ()=>cargarN(6)); }

// Contacto: feedback al enviar
const form = document.getElementById("form-contacto");
const toast = document.getElementById("toast");
if (form){
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    toast.classList.remove("hidden");
    toast.classList.add("animate__animated","animate__fadeInDown");
    setTimeout(()=> toast.classList.add("hidden"), 2200);
    form.reset();
  });
}
