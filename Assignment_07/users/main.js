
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

// Q1. Get all courses
async function getAllCourses() {
  try {
    const [rows] = await db.execute("SELECT * FROM courses")
    return rows
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q2. Get course by ID
async function getCourseById(courseId) {
  try {
    const sql = "SELECT * FROM courses WHERE course_id = ?"
    const [rows] = await db.execute(sql, [courseId])
    return rows[0] || null
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q3. Get courses by status
async function getCoursesByStatus(status) {
  try {
    const sql = "SELECT * FROM courses WHERE status = ?"
    const [rows] = await db.execute(sql, [status])
    return rows
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q4. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
  try {
    const sql = `
      INSERT INTO courses
      (course_name, description, start_date, end_date, total_planned_hours)
      VALUES (?, ?, ?, ?, ?)
    `
    const [rows] = await db.execute(sql, [
      courseName, description, startDate, endDate, totalPlannedHours
    ])
    return rows.insertId
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q5. Update course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
  try {
    const sql = `
      UPDATE courses
      SET course_name = ?,
          description = ?,
          start_date = ?,
          end_date = ?,
          total_planned_hours = ?
      WHERE course_id = ?
    `
    const [rows] = await db.execute(sql, [
      courseName, description, startDate, endDate, totalPlannedHours, courseId
    ])
    return rows.affectedRows
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q6. Update course status
async function updateCourseStatus(courseId, status) {
  try {
    const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
    const [rows] = await db.execute(sql, [status, courseId])
    return rows.affectedRows
  } catch (err) {
    console.log("Error : ", err)
    throw err
  }
}

// Q7. Delete course
async function deleteCourse(courseId) {
  try {
    const sql = "DELETE FROM courses WHERE course_id = ?"
    const [rows] = await db.execute(sql, [courseId])
    return rows.affectedRows
  } catch (err) {
    if (err.errno === 1451) {
      console.log("Cannot delete course because related modules or schedules exist.")
      return 0
    }
    console.log("Error : ", err)
    throw err
  }
}

// Main function
async function main() {
  try {

    // Q1
    // const courses = await getAllCourses()
    // console.log(courses)

    // Q2
    // const course = await getCourseById(1)
    // if (course != null) {
    //   console.log("found : ", course)
    // }
    // else {
    //   console.log("course not found")
    // }

    // Q3
    // const status = "upcoming"
    // const courses = await getCoursesByStatus(status)
    // if (courses.length > 0) {
    //   console.log("Courses found : ", courses)
    // }
    // else {
    //   console.log("No courses found")
    // }

    // Q4
    // const courseName = "SQL Programming"
    // const description = "Database management course"
    // const startDate = "2027-06-01"
    // const endDate = "2027-08-01"
    // const totalPlannedHours = 100
    // const course = await createCourse(
    //   courseName, description, startDate, endDate, totalPlannedHours
    // )
    // console.log("Inserted ID : ", course)

    // Q5
    // const id = 1
    // const courseName = "Full Stack Development"
    // const description = "Frontend and Backend Development"
    // const startDate = "2027-01-05"
    // const endDate = "2027-04-30"
    // const totalPlannedHours = 300
    // const course = await updateCourse(
    //   id, courseName, description, startDate, endDate, totalPlannedHours
    // )
    // if (course > 0) {
    //   console.log("Affected rows : ", course)
    // }
    // else {
    //   console.log("Course not found or no changes made")
    // }

    // Q6
    // const id = 1
    // const status = "ongoing"
    // const course = await updateCourseStatus(id, status)
    // if (course > 0) {
    //   console.log("Affected rows : ", course)
    // }
    // else {
    //   console.log("Course not found or no changes made")
    // }

    // Q7
    // const id = 4
    // const course = await deleteCourse(id)
    // if (course > 0) {
    //   console.log("Affected rows : ", course)
    // }
    // else {
    //   console.log("Course not found or deletion unsuccessful")
    // }

  } catch (err) {
    console.log("Error : ", err)
  }
  finally {
    await db.end()
  }
}

main()
