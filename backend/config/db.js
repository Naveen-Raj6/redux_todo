import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

export const db = mysql.createConnection({
  host: "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "root",
  port:3307,
  database: process.env.DB_NAME || "redux_todo",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected");

    // db.query("CREATE TABLE todos ( id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(255) NOT NULL,status VARCHAR(50) DEFAULT 'not_yet');",(function(err,result){
    //     if(err) throw err;
    //     console.log(result);
        
    // }))
});
