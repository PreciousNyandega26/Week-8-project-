const { connectDB, mongoose } = require('./db');
const { Students } = require('./models/students');


async function main(){
    await connectDB();

    await Students.deleteMany({});

    await Students.insertMany([
        {name: "Alice Kariuki", email:"alicekariuki@gmail.com", year:"senior", course:"Computer Science"},
        {name: "David Mwangi", email:"davidmwangi@gmail.com", year:"junior", course:"Information Technology"},
        {name: "Bob Tito", email: "bobtito@gmail.com", year : "freshman", course: "Software Engineering" },
        {name: "Eva Njeri", email: "evanjeri@gmail.com", year : "sophomore", course: "Computer Engineering" },
    ]);


    console.log("Data populated");
    await mongoose.disconnect();
}

main();