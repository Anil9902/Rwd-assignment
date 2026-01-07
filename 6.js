const para=document.getElementById("myPara");
para.onmouseover=function(){
    para.style.color="blue";
    para.textContent="hello am fine";

};
para.onmouseout=function(){
    para.style.color="black";
    para.textContent="am ani";
};

