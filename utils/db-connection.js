const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("testdb4", "root", "Google@123", {
    host: "localhost",
    dialect: "mysql"
});

sequelize.authenticate()
    .then(() => console.log("Connected to MySQL"))
    .catch(err => console.log(err));

module.exports = sequelize;
