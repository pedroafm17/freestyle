function attdata(){
    const datatual = new Date();
    const dataalvo = new Date("2026-07-22");
    const local = document.getElementById("dias");    

    const diferenca = dataalvo - datatual;
    const diasfaltando = Math.floor(diferenca/(1000* 60 * 60 *24*-1));
    local.textContent = `${diasfaltando+1}`
}

function attdata2(){
    const datatual = new Date();
    const dataalvo = new Date("2026-12-24");
    const local = document.getElementById("dias2")

    const diferenca = dataalvo-datatual;
    const diasfaltando = Math.floor(diferenca/(1000*60*60*24*-1))

    local.textContent = `${diasfaltando+1}`;

}

function attdata3(){
    const datatual = new Date();
    const dataalvo = new Date("2026-12-18");
    const local = document.getElementById("dias3")

    const diferenca = dataalvo-datatual;
    const diasfaltando = Math.floor(diferenca/(1000*60*60*24*-1))
    local.textContent = `${diasfaltando+1}`;

}

function attdata4(){
    const datatual = new Date();
    const dataalvo = new Date("2026-11-08");
    const local = document.getElementById("dias4")

    const diferenca = dataalvo-datatual;
    const diasfaltando = Math.floor(diferenca/(1000*60*60*24*-1))

    local.textContent = `${diasfaltando+1}`;

}

function attdata5(){
    const datatual = new Date();
    const dataalvo = new Date("2027-02-18");
    const local = document.getElementById("dias5")

    const diferenca = dataalvo-datatual;
    const diasfaltando = Math.floor(diferenca/(1000*60*60*24))

    local.textContent = `${diasfaltando+1}`;

}

function attdata6(){
    const datatual = new Date();
    const dataalvo = new Date("2027-02-26");
    const local = document.getElementById("dias6")

    const diferenca = dataalvo-datatual;
    const diasfaltando = Math.floor(diferenca/(1000*60*60*24))

    local.textContent = `${diasfaltando+1}`;

}

attdata();
attdata2();
attdata3();
attdata4();
attdata5();
attdata6();