const express = require("express");
const app = express();
const routes = require("./routes/routes");
const sequelize = require("./utils/db-connection");
require("./models"); 

app.use(express.json());
app.use("/", routes);

sequelize.sync().then(() => {
    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
});
