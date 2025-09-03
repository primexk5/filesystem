const fs = require("fs");

const students = "Ptb\nJoshua\nnewking\nnanbam\nchinem\nunique";



// first answer
fs.writeFile('students.txt', students, (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});


// second answer
fs.appendFile('students.txt', '\nphillip\nJoy', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});


// third answer
 fs.readFile('students.txt', 'utf-8' , (err, data) =>{
    try{
       console.log(data)
    }catch (err){
       console.log('operation failed')
    }
});


// fourth answer
fs.renameSync('students.txt', 'web2.txt', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});



// fifth answer
fs.copyFile('web2.txt', 'web2-advance.txt', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});


// sixth answer
fs.unlink('web2-advance.txt', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});



fs.mkdir('backup', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});



// seventh answer
fs.renameSync('web2.txt', 'backup/web2.txt', (err) =>{
    try{
       console.log('operation successfull')
    }catch (err){
       console.log('operation failed')
    }
});


