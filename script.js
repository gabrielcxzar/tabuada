function gerar(){
    var num = document.getElementById("num").value
    var res = document.getElementById("res")
    res.innerHTML=''
    if(num===''){
        alert('Por favor, digite um número.')
    } else{
        num = Number(num)
        for(var i=0;i<=10;i++){
            var resultado = num*i
            res.innerHTML+= `<tr>${num} x ${i} = ${resultado}</tr>`
        }
    }
}