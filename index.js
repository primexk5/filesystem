const fs = require('fs');


const filePath = "./users.json";


// async function readUsers(filePath) {
//     try {
//         const data = await fs.promises.readFile(filePath, 'utf-8');
//         console.log(data.toString());
//     } catch (err) {
//         console.error(err);
//     }
// }

// readUsers(filePath);


// async function addUser(newUser) {
//     try {
//         const data = await fs.promises.readFile(filePath, 'utf-8');
//         const users = JSON.parse(data);
//         users.push(newUser);
//         await fs.promises.writeFile(filePath, JSON.stringify(users, null, 2));
//         console.log('User added');
//     } catch (err) {
//         console.error(err);
//     }
// }



// const newUser = { id: 3, name: 'collins', email: 'collins@gmail.com' };
// addUser(newUser);



// async function updateUser(Id, updatedInfo) {
//     try {
//         const data = await fs.promises.readFile(filePath, 'utf-8');
//         const users = JSON.parse(data);
//         const index = users.findIndex(user => user.id === Id);
//         if (index !== -1) {
//             users[index] = { ...users[index], ...updatedInfo };
//             await fs.promises.writeFile(filePath, JSON.stringify(users, null, 2));
//             console.log('User updated');
//         } else {
//             console.log('User not found');
//         }
//     } catch (err) {
//         console.error(err);
//     }
// }


// const updatedInfo = { name: 'felixx' };
// updateUser(2, updatedInfo);



// async function deleteUser(Id) {
//     try {
//         const data = await fs.promises.readFile(filePath, 'utf-8');
//         const users = JSON.parse(data);
//         const filteredUsers = users.filter(user => user.id !== Id);
//         await fs.promises.writeFile(filePath, JSON.stringify(filteredUsers, null, 2));
//         console.log('User deleted');    
//     } catch (err) {
//         console.error(err);
//     }
// }


// deleteUser(2);



