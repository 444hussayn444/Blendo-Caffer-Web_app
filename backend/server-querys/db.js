import mysql from "mysql2/promise"


// connect to Database and return connection "<reuseable function>"

export default async function get_db_connection() {

    var connection = await mysql.createConnection({
        host: "localhost",
        user: "four",
        password: process.env.PASSWORD,
        database: "four"
    })


    return connection
}
