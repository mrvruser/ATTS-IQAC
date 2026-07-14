const bcrypt=require("bcryptjs");


async function hashPassword(password){

const hash=await bcrypt.hash(

password,

10

);


console.log(hash);

}


// hashPassword("admin123");

// hashPassword("faculty123");

hashPassword("hod123");

// hashPassword("coordinator123");