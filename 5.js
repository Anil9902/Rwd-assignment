let student={
    name:"abc",
    age:21,
    course:CS,
    displayDetails:function() {
        return "Name:"+this.name+"<br>"
        + "age:"+this.age+"<br>"+
        "course:"+this.course
    }
};
document.getElementById("details").innerHTML=student.displayDetails();