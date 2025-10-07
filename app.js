let students = [];
document.getElementById('submit-btn') .addEventListener('click' , (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const grade = document.getElementById('grade').value;

    if (name && age && grade){
        const student={
            name,
           age,
           grade
        };
        
        students.push(student);
        document.getElementById('student-form').reset();
    } else{alert("Fill out all fields");

    }

});
 document.getElementById("show-data-btn") .addEventListener("click" , () =>{
    const jsonData = JSON.stringify(students, null, 2);
    document.getElementById('output').innerHTML = `<pre>${jsonData}</pre>`;
 });