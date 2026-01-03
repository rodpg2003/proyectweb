var d=document;
class nutri{
    falt=()=>{
        let elems=d.querySelectorAll(".nn>input"),arr=[],chck=0,cnt=0;
        for(let i=0;i<elems.length;i++){
            elems[i].addEventListener("input",(e)=>{
                console.log(`elem: ${e.target.value}`);
                if(e.target.value.length==0){
                    let el=d.createElement("div");
                    el.classList.add("wardiv");
                    el.setAttribute("id",`${e.target.getAttribute("id")}w`);
                    if(e.target.getAttribute("id")=="pesog"){
                        el.textContent="Introduce tu Peso"
                    }else if(e.target.getAttribute("id")=="altur"){
                        el.textContent="Introduce tu Altura"
                    }else if(e.target.getAttribute("id")=="ageg"){
                        el.textContent="Introduce tu Edad"
                    }
                    d.querySelector(".n1fal").appendChild(el);
                }else{
                    let les=d.querySelectorAll(`.n1fal>input`);
                    for(let i=0;i<les.length;i++){
                        if(les[i].getAttribute("id")==`${e.target.getAttribute("id")}`){
                            les[i].remove();
                        }
                    }
                }
            });
            console.log("Start el")
            let el=d.createElement("div");
            el.classList.add("wardiv");
            el.setAttribute("id",`${elems[i].getAttribute("id")}w`);
            if(i==0){
                el.textContent="Introduce tu Peso";
            }else if(i==1){
                el.textContent="Introduce tu Altura";
            }else if(i==2){
                 el.textContent="Introduce tu Edad";
            }
            d.querySelector(".n1fal").appendChild(el);
        }
        elems=d.querySelectorAll(".chflex>input");
        for(let i=0;i<elems.length;i++){
             let el=d.createElement("div"),rf=elems[i].getAttribute("id");
            el.classList.add("wardiv");
            if(rf=="chin"&&elems[i].checked==false){
                console.log(elems[i].checked);
                cnt++;
            }
        }
        if(cnt==2){
            el.textContent="Introduzca su sexo";
            arr.push(el);
        }
        
    }
    chfunc=()=>{
        let elems=d.querySelectorAll(".chflex>input");
        for(let i=0;i<elems.length;i++){
            elems[i].addEventListener("click",(e)=>{
                console.log(e.target.checked);
                if(e.target.checked==true){
                    if(elems.length>i+1){
                        elems[i+1].setAttribute("disabled","True");
                    }else{
                        elems[i-1].setAttribute("disabled","True");
                    }
                }else{
                    if(elems.length>i+1){
                        console.log("el dis");
                        elems[i+1].removeAttribute("disabled");
                    }else{
                        console.log("el disa");
                        elems[i-1].removeAttribute("disabled");
                    }
                }
            })
        }
    }
    calc=()=>{
        let elems=d.querySelectorAll(".nn>input"),arr=[];
        for(let i=0;i<elems.length;i++){
            if(elems[i].value.length>0){
                arr.push(elems[i].value);
            }
        }
        elems=d.querySelectorAll(".chflex>input");
        for(let i=0;i<elems.length;i++){
            if(elems[i].checked==true){
                arr.push(i);
            }
        }
    }
}
(()=>{
    let nmn=new nutri();
    nmn.chfunc();
    nmn.falt();
})();