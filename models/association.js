const designation = require("./designation");
const role = require("./role");
const User = require("./User");
const project = require("./project");
const modules = require("./modules");
const submodules = require("./submodules");
const userprivilege = require("./userprivilege");
const privilege = require("./privilege");
const groupprivilege = require("./groupprivilege");
const projectallocation = require("./projectallocation");
const Projectallocationhistory = require("./projectallocationhistory");
const release = require("./release");
const Smtpconfig = require("./smtpconfig");
const Testcase = require("./testcase");
const Releasetestcase = require("./releasetestcase");
const Defecthistory = require("./defecthistory");
const Defect = require("./defect");
const allocatemodules = require("./allocatemodules");
const projectuserprivilege = require("./projectuserprivilege");
const releasetestcase = require("./releasetestcase");
const severity = require("./severity");
const priority = require("./priority");
const defectstatus = require("./defectstatus");
const releasetype = require("./releasetype");
const defecttype = require("./defecttype");
const testcase = require("./testcase");
const comments = require("./comments");
const bench = require("./bench");
const emailuser = require("./emailuser");

// Designation  can have many users, user can have 1 
designation.hasMany(User, {foreignKey: 'designation_id'});
User.belongsTo(designation,{foreignKey:'designation_id',});


// ProjectAllocation (Join Table)
project.hasMany(projectallocation, { foreignKey: 'project_id' });
projectallocation.belongsTo(project, { foreignKey: 'project_id'});

User.hasMany(projectallocation, { foreignKey: 'user_id' });
projectallocation.belongsTo(User,{ foreignKey: 'user_id'});

role.hasMany(projectallocation, { foreignKey: 'role_id' });
projectallocation.belongsTo(role, { foreignKey: 'role_id' });


// ProjectUserPrivilege (Join Table)
project.hasMany(projectuserprivilege,{ foreignKey: 'project_id' });
projectuserprivilege.belongsTo(project,{ foreignKey: 'project_id' });

User.hasMany(projectuserprivilege, { foreignKey: 'user_id'});
projectuserprivilege.belongsTo(User,{ foreignKey: 'user_id' });

privilege.hasMany(projectuserprivilege, { foreignKey: 'privilege_id' });
projectuserprivilege.belongsTo(privilege, { foreignKey: 'privilege_id' });


// DefectHistory
Defect.hasMany(Defecthistory,{ foreignKey: 'defect_id' });
Defecthistory.belongsTo(Defect, { foreignKey: 'defect_id' });

//project
User.hasMany(project,{ foreignKey:'user_id'});
project.belongsTo(User,{  foreignKey: 'user_id',});

//module
project.hasMany(modules, { foreignKey: 'project_id' });
modules.belongsTo(project, { foreignKey: 'project_id'});

//releasetestcase
User.hasMany(releasetestcase, { foreignKey: 'user_id'  });
releasetestcase.belongsTo(User, { foreignKey: 'user_id' });  
    
release.hasMany(releasetestcase,{ foreignKey: 'release_id' });
releasetestcase.belongsTo(release, { foreignKey: 'release_id' });

Testcase.hasMany(releasetestcase,  { foreignKey: 'testcase_id' });
releasetestcase.belongsTo(Testcase, { foreignKey: 'testcase_id'});

// ================= User → Defects assigned BY them =================
Defect.belongsTo(User, { foreignKey: 'assigned_by', as: 'AssignedBy' });
User.hasMany(Defect, { foreignKey: 'assigned_by', as: 'AssignedByDefects', inverse: { as: 'AssignedBy' } });

// ================= User → Defects assigned TO them =================
Defect.belongsTo(User, { foreignKey: 'assigned_to', as: 'AssignedTo' });
User.hasMany(Defect, { foreignKey: 'assigned_to', as: 'AssignedToDefects', inverse: { as: 'AssignedTo' } });

project.hasMany(Defect, { foreignKey: 'project_id' });
Defect.belongsTo(project, { foreignKey: 'project_id' });

modules.hasMany(Defect, { foreignKey: 'modules_id' });
Defect.belongsTo(modules, { foreignKey: 'modules_id' });

submodules.hasMany(Defect, { foreignKey: 'sub_module_id' });
Defect.belongsTo(submodules, { foreignKey: 'sub_module_id' });

severity.hasMany(Defect, { foreignKey: 'severity_id' });
Defect.belongsTo(severity, { foreignKey: 'severity_id' });

priority.hasMany(Defect, { foreignKey: 'priority_id' });
Defect.belongsTo(priority, { foreignKey: 'priority_id' });

defectstatus.hasMany(Defect, { foreignKey: 'defect_status_id' });
Defect.belongsTo(defectstatus, { foreignKey: 'defect_status_id' });

releasetestcase.hasMany(Defect, { foreignKey: 'release_test_case_id' });
Defect.belongsTo(releasetestcase, { foreignKey: 'release_test_case_id' });

// ProjectAllocationHistory (Join Table)
project.hasMany(Projectallocationhistory, { foreignKey: 'project_id' });
Projectallocationhistory.belongsTo(project, { foreignKey: 'project_id' });

User.hasMany(Projectallocationhistory, { foreignKey: 'user_id' });
Projectallocationhistory.belongsTo(User, { foreignKey: 'user_id' });

role.hasMany(Projectallocationhistory, { foreignKey: 'role_id' });
Projectallocationhistory.belongsTo(role, { foreignKey: 'role_id' });

//release
project.hasMany(release, { foreignKey: 'project_id' });
release.belongsTo(project, {foreignKey: 'project_id' });

releasetype.hasMany(release, { foreignKey: 'release_type_id' });
release.belongsTo(releasetype, {foreignKey: 'release_type_id'});
   
//testcase
defecttype.hasMany(testcase, { foreignKey: 'type_id' });
testcase.belongsTo(defecttype, { foreignKey: 'type_id' });

modules.hasMany(testcase, { foreignKey: 'module_id' });
testcase.belongsTo(modules, { foreignKey: 'module_id' });

project.hasMany(testcase, { foreignKey: 'project_id' });
testcase.belongsTo(project, { foreignKey: 'project_id' });

severity.hasMany(testcase, { foreignKey: 'severity_id' });
testcase.belongsTo(severity, { foreignKey: 'severity_id' });

submodules.hasMany(testcase, { foreignKey: 'sub_module_id' });
testcase.belongsTo(submodules, { foreignKey: 'sub_module_id' });

// GroupPrivilege 
privilege.hasMany(groupprivilege, { foreignKey: 'privilege_id' });
groupprivilege.belongsTo(privilege, { foreignKey: 'privilege_id' });

role.hasMany(groupprivilege, { foreignKey: 'role_id' });
groupprivilege.belongsTo(role, { foreignKey: 'role_id' });

//comment
Defect.hasMany(comments, { foreignKey: 'defect_id' });
comments.belongsTo(Defect, { foreignKey: 'defect_id' });

User.hasMany(comments, { foreignKey: 'user_id' });
comments.belongsTo(User, { foreignKey: 'user_id' });

// Bench 
User.hasMany(bench, { foreignKey: 'user_id' });
bench.belongsTo(User, { foreignKey: 'user_id' });

//user privilege
privilege.hasMany(userprivilege, { foreignKey: 'privilege_id' });
userprivilege.belongsTo(privilege, { foreignKey: 'privilege_id' });

project.hasMany(userprivilege, { foreignKey: 'project_id' });
userprivilege.belongsTo(project, { foreignKey: 'project_id' });

User.hasMany(userprivilege, { foreignKey: 'user_id' });
userprivilege.belongsTo(User, { foreignKey: 'user_id' });

//submodules
modules.hasMany(submodules, { foreignKey: 'modules_id' });
submodules.belongsTo(modules, { foreignKey: 'modules_id'});

//email user
User.hasOne(emailuser, { foreignKey: 'user_id' });
emailuser.belongsTo(User, { foreignKey: 'user_id' });

//allocate module
modules.hasMany(allocatemodules, { foreignKey: 'modules_id' });
allocatemodules.belongsTo(modules, { foreignKey: 'modules_id' });

project.hasMany(allocatemodules, { foreignKey: 'project_id' });
allocatemodules.belongsTo(project, { foreignKey: 'project_id' });

submodules.hasMany(allocatemodules, { foreignKey: 'sub_module_id' });
allocatemodules.belongsTo(submodules, { foreignKey: 'sub_module_id' });

User.hasMany(allocatemodules, { foreignKey: 'user_id' });
allocatemodules.belongsTo(User, { foreignKey: 'user_id' });