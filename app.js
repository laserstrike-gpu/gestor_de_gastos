const inputConcepto = document.querySelector("#inputConcepto");
const inputMonto = document.querySelector("#inputMonto");

const botonAgregar = document.querySelector("#botonAgregar");
const listaGastos = document.querySelector("#listaGastos");

const total = document.querySelector("#total");

const gastos = [];

const gastosGuardados = localStorage.getItem("gastos");
if (gastosGuardados){
    const datos = JSON.parse(gastosGuardados);
    gastos.push(...datos);
}

let indiceEditando = -1;

botonAgregar.addEventListener("click", agregarGasto);

function agregarGasto(){
    const concepto = inputConcepto.value;
    const monto = Number(inputMonto.value);

    if(concepto.trim() === "" || monto <= 0){
        alert("Completa todos los campos.");
        return
    }
  
    const gasto = {
        concepto: concepto,
        monto: monto,
    }

    if (indiceEditando == -1){
        gastos.push(gasto);
    }else{
        gastos[indiceEditando] = gasto;
        indiceEditando = -1;
    }

    inputConcepto.value = "";
    inputMonto.value = "";

    botonAgregar.textContent = "Agregar Gasto"

    localStorage.setItem("gastos", JSON.stringify(gastos));

    mostrarGastos();
    inputConcepto.Focus();
}


function mostrarGastos(){

    listaGastos.innerHTML = "";//scrib cod html

    let suma = 0;

    gastos.forEach(function(gasto, indice){//gsto cntiene el elmnto actal dl rcrrido
        
        const fila = document.createElement("p");//crea <p> en fila

        fila.innerHTML = `
        ${gasto.concepto} - $${gasto.monto}
        <button class="editar" data-indice="${indice}">Editar</button>
        <button class="eliminar" data-indice="${indice}">Eliminar</button>
        `;

        const botonEditar = fila.querySelector(".editar");
        const botonEliminar = fila.querySelector(".eliminar");

        inputConcepto.focus();

        botonEditar.addEventListener("click", function () {
            const indice = botonEditar.dataset.indice;
            const gasto = gastos[indice];

            inputConcepto.value = gasto.concepto;
            inputMonto.value = gasto.monto;

            inputConcepto.focus();

            indiceEditando = indice;

            botonAgregar.textContent = "Guardar cambios";
            
        })

        botonEliminar.addEventListener("click", function(){
            const indice = botonEliminar.dataset.indice;
            gastos.splice(indice, 1);
            mostrarGastos();

        })

        listaGastos.appendChild(fila);//agrga la fila al div

        suma += gasto.monto;

    });

    total.textContent = "Total: $" + suma;

};
mostrarGastos();