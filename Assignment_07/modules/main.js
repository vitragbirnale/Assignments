
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_APPDB,
  connectionLimit: 10,
  waitForConnections: true
})

// Q1. Get all modules
async function getAllModules() {
  try {
    const [rows] = await db.execute("SELECT * FROM modules")
    return rows
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q2. Get module by ID
async function getModuleById(moduleId) {
  try {
    const sql = "SELECT * FROM modules WHERE module_id = ?"
    const [rows] = await db.execute(sql, [moduleId])
    return rows[0] || null
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q3. Get modules by course ID
async function getModulesByCourse(courseId) {
  try {
    const sql = "SELECT * FROM modules WHERE course_id = ?"
    const [rows] = await db.execute(sql, [courseId])
    return rows
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
  try {
    const sql = `
      INSERT INTO modules
      (course_id, module_name, description, planned_hours)
      VALUES (?, ?, ?, ?)
    `
    const [rows] = await db.execute(sql, [
      courseId, moduleName, description, plannedHours
    ])
    return rows
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
  try {
    const sql = `
      UPDATE modules
      SET module_name = ?,
          description = ?,
          planned_hours = ?
      WHERE module_id = ?
    `
    const [rows] = await db.execute(sql, [
      moduleName, description, plannedHours, moduleId
    ])
    return rows.affectedRows
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q6. Update module status
async function updateModuleStatus(moduleId, status) {
  try {
    const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
    const [rows] = await db.execute(sql, [status, moduleId])
    return rows.affectedRows
  } catch (err) {
    console.log("Error : ", err)
  }
}

// Q7. Delete module
async function deleteModule(moduleId) {
  try {
    const sql = "DELETE FROM modules WHERE module_id = ?"
    const [rows] = await db.execute(sql, [moduleId])
    return rows.affectedRows
  } catch (err) {
    console.log("Error : ", err)
  }
}

async function main() {
  try {

    // Q1
    // const modules = await getAllModules()
    // console.log(modules)

    // Q2
    // const module = await getModuleById(1)
    // if (module != null) {
    //   console.log("found : ", module)
    // }
    // else {
    //   console.log("module not found")
    // }

    // Q3
    // const courseId = 1
    // const modules = await getModulesByCourse(courseId)
    // if (modules.length > 0) {
    //   console.log("Modules found : ", modules)
    // }
    // else {
    //   console.log("No modules found")
    // }

    // Q4
    // const courseId = 1
    // const moduleName = "Node JS"
    // const description = "Backend development using Node JS"
    // const plannedHours = 40
    // const module = await createModule(
    //   courseId, moduleName, description, plannedHours
    // )
    // console.log("Inserted ID : ", module.insertId)

    // Q5
    // const id = 1
    // const moduleName = "HTML and CSS"
    // const description = "Frontend development fundamentals"
    // const plannedHours = 45
    // const module = await updateModule(
    //   id, moduleName, description, plannedHours
    // )
    // if (module > 0) {
    //   console.log("Affected rows : ", module)
    // }
    // else {
    //   console.log("Module not found or no changes made")
    // }

    // Q6
    // const id = 1
    // const status = "ongoing"
    // const module = await updateModuleStatus(id, status)
    // if (module > 0) {
    //   console.log("Affected rows : ", module)
    // }
    // else {
    //   console.log("Module not found or no changes made")
    // }

    // Q7
    // const id = 7
    // const module = await deleteModule(id)
    // if (module > 0) {
    //   console.log("Affected rows : ", module)
    // }
    // else {
    //   console.log("Module not found")
    // }

  } catch (err) {
    console.log("Error : ", err)
  }
  finally {
    await db.end()
  }
}

main()
