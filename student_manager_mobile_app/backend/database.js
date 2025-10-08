const mysql=require('mysql2');

const connection=mysql.createConnection({

    host: 'localhost',
    user: 'root',
    password: 'vedran',
    database: 'student_app_db',
    port: 3307

})

module.exports=connection.promise();