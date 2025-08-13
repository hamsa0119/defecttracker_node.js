const express = require('express');
const app = express();
// import the sequelize database from db.js file
const sequelize = require('./config/database.js');

require('./models/designation'); 
require('./models/User');
require('./models/releasetype');
require('./models/role');
require('./models/modules');
require('./models/project');
require('./models/bench');
require('./models/privilege.js');
require('./models/defecttype');
require('./models/submodules');
require('./models/defectstatus');
require('./models/emailuser');
require('./models/priority');
require('./models/severity');
require('./models/userprivilege.js');
require('./models/testcase');
require('./models/projectallocation');
require('./models/projectuserprivilege');
require('./models/releasetestcase');
require('./models/release');
require('./models/defect');
require('./models/defecthistory');
require('./models/smtpconfig.js');
require('./models/projectallocationhistory.js');
require('./models/groupprivilege.js');
require('./models/comments');
require('./models/allocatemodules');
require('./models/association');

// const designationRoutes = require('./routes/designationroutes');
// app.use(express.json());

// app.use('/api/designations', designationRoutes);
  


// this function will run when start  in root path
//function that handles the request & response 
app.get('/', async (req, res) => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    res.send('Database connected successfully');
  } catch (error) {
    res.status(500).send('Connection failed: ' + error.message);
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});