   const courseName = "SQL Programming"
    const description = "Database management course"
    const startDate = "2027-06-01"
    const endDate = "2027-08-01"
    const totalPlannedHours = 100
    const course = await createCourse(
      courseName, description, startDate, endDate, totalPlannedHours
    )
    console.log("Inserted ID : ", course)