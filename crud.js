const { connectDB, mongoose} = require('./db');
const { Student } = require('./models/students');

async function main(){
  try {
    await connectDB();

    // Create
    const John = await Student.create({name: "John Wachira", email: "johnwachira@gmail.com"});
    console.log("Created student:", John);

    // READ
    const students = await Student.find().select("name email");
    console.log("All Students:", students);

    // UPDATE
    const updateRes = await Student.updateOne({email:"johnwachira@gmail.com"},{year:"sophomore"});
    console.log("Update result:", updateRes);

    // DELETE
    const deleteRes = await Student.deleteOne({email:"bobtito@gmail.com"});
    console.log("Delete result:", deleteRes);
  } catch (err) {
    console.error('Error in main():', err.message);
  } finally {
    try {
      await mongoose.disconnect();
      console.log('Disconnected from MongoDB');
    } catch (err) {
      console.error('Error disconnecting:', err.message);
    }
  }
}

main();