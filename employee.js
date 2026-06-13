const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";

async function main() {
    const client = new MongoClient(url);

    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db("Employee");
        const employees = db.collection("employees");

        // Insert
        await employees.insertOne({
            empId: 101,
            name: "Gnanasree",
            department: "CSE",
            salary: 50000
        });

        console.log("Employee Inserted");

        // Find
        const result = await employees.find().toArray();
        console.log(result);

        // Update
        await employees.updateOne(
            { empId: 101 },
            { $set: { salary: 60000 } }
        );

        console.log("Employee Updated");

    } catch (err) {
        console.log(err);
    } finally {
        await client.close();
    }
}

main();