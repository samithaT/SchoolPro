
let students = JSON.parse(localStorage.getItem("students")) || [];

function addStudent() {

    let name = document.getElementById("studentName").value;
    let studentClass = document.getElementById("studentClass").value;
    let section = document.getElementById("studentSection").value;
    let parent = document.getElementById("parentName").value;

    if (name === "" || studentClass === "" ||
        section === "" || parent === "") {

        alert("Please fill all fields");
        return;
    }

    let student = {
        id: Date.now(),
        name: name,
        studentClass: studentClass,
        section: section,
        parent: parent
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    clearForm();
    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");
    let search = document.getElementById("searchStudent").value.toLowerCase();

    list.innerHTML = "";

    students.filter(student =>
        student.name.toLowerCase().includes(search)
    ).forEach(student => {

        list.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.studentClass}</td>
                <td>${student.section}</td>
                <td>${student.parent}</td>
                <td>
                    <button onclick="editStudent(${student.id})">Edit</button>
                    <button onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

function editStudent(id) {

    let student = students.find(s => s.id === id);

    document.getElementById("studentName").value = student.name;
    document.getElementById("studentClass").value = student.studentClass;
    document.getElementById("studentSection").value = student.section;
    document.getElementById("parentName").value = student.parent;

    deleteStudent(id);
}

function clearForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("studentSection").value = "";
    document.getElementById("parentName").value = "";
}

displayStudents();

// Teacher Management

let teachers = JSON.parse(localStorage.getItem("teachers")) || [];

function addTeacher() {

    let name = document.getElementById("teacherName").value;
    let subject = document.getElementById("teacherSubject").value;
    let teacherClass = document.getElementById("teacherClass").value;
    let email = document.getElementById("teacherEmail").value;

    if (name === "" || subject === "" ||
        teacherClass === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let teacher = {
        id: Date.now(),
        name: name,
        subject: subject,
        teacherClass: teacherClass,
        email: email
    };

    teachers.push(teacher);

    localStorage.setItem("teachers", JSON.stringify(teachers));

    clearTeacherForm();
    displayTeachers();
}

function displayTeachers() {

    let list = document.getElementById("teacherList");

    list.innerHTML = "";

    teachers.forEach(teacher => {

        list.innerHTML += `
            <tr>
                <td>${teacher.name}</td>
                <td>${teacher.subject}</td>
                <td>${teacher.teacherClass}</td>
                <td>${teacher.email}</td>
                <td>
                    <button onclick="editTeacher(${teacher.id})">Edit</button>
                    <button onclick="deleteTeacher(${teacher.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteTeacher(id) {

    teachers = teachers.filter(t => t.id !== id);

    localStorage.setItem("teachers", JSON.stringify(teachers));

    displayTeachers();
}

function editTeacher(id) {

    let teacher = teachers.find(t => t.id === id);

    document.getElementById("teacherName").value = teacher.name;
    document.getElementById("teacherSubject").value = teacher.subject;
    document.getElementById("teacherClass").value = teacher.teacherClass;
    document.getElementById("teacherEmail").value = teacher.email;

    deleteTeacher(id);
}

function clearTeacherForm() {

    document.getElementById("teacherName").value = "";
    document.getElementById("teacherSubject").value = "";
    document.getElementById("teacherClass").value = "";
    document.getElementById("teacherEmail").value = "";
}

displayTeachers();

/* Class Management */

let classes = JSON.parse(localStorage.getItem("classes")) || [];

function addClass() {

    let name = document.getElementById("className").value;
    let section = document.getElementById("classSection").value;
    let teacher = document.getElementById("classTeacher").value;

    if (name === "" || section === "" || teacher === "") {
        alert("Please fill all fields");
        return;
    }

    let newClass = {
        id: Date.now(),
        name: name,
        section: section,
        teacher: teacher
    };

    classes.push(newClass);

    localStorage.setItem("classes", JSON.stringify(classes));

    clearClassForm();
    displayClasses();
}

function displayClasses() {

    let list = document.getElementById("classList");

    list.innerHTML = "";

    classes.forEach(item => {

        list.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.section}</td>
                <td>${item.teacher}</td>
                <td>
                    <button onclick="deleteClass(${item.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteClass(id) {

    classes = classes.filter(item => item.id !== id);

    localStorage.setItem("classes", JSON.stringify(classes));

    displayClasses();
}

function clearClassForm() {

    document.getElementById("className").value = "";
    document.getElementById("classSection").value = "";
    document.getElementById("classTeacher").value = "";
}

displayClasses();

/* Attendance Management */

let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

function loadAttendanceStudents() {

    let select = document.getElementById("attendanceStudent");

    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {

        select.innerHTML += `
            <option value="${student.id}">
                ${student.name}
            </option>
        `;

    });
}

function markAttendance() {

    let studentId = document.getElementById("attendanceStudent").value;
    let date = document.getElementById("attendanceDate").value;
    let status = document.getElementById("attendanceStatus").value;

    if (studentId === "" || date === "") {
        alert("Please select student and date");
        return;
    }

    let student = students.find(s => s.id == studentId);

    let record = {
        id: Date.now(),
        studentId: student.id,
        name: student.name,
        date: date,
        status: status
    };

    attendance.push(record);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    displayAttendance();

    alert("Attendance marked successfully!");
}

function displayAttendance() {

    let list = document.getElementById("attendanceList");

    list.innerHTML = "";

    attendance.forEach(record => {

        list.innerHTML += `
            <tr>
                <td>${record.name}</td>
                <td>${record.date}</td>
                <td>${record.status}</td>
                <td>
                    <button onclick="deleteAttendance(${record.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });
}

function deleteAttendance(id) {

    attendance = attendance.filter(a => a.id !== id);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    displayAttendance();
}

loadAttendanceStudents();
displayAttendance();


/* Grade Management */

let grades = JSON.parse(localStorage.getItem("grades")) || [];

function loadGradeStudents() {

    let select = document.getElementById("gradeStudent");

    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {

        select.innerHTML += `
            <option value="${student.id}">
                ${student.name}
            </option>
        `;
    });
}

function addGrade() {

    let studentId = document.getElementById("gradeStudent").value;
    let subject = document.getElementById("gradeSubject").value;
    let marks = document.getElementById("studentMarks").value;

    if (studentId === "" || subject === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    marks = Number(marks);

    if (marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100");
        return;
    }

    let student = students.find(s => s.id == studentId);

    let grade;

    if (marks >= 90) {
        grade = "A+";
    } else if (marks >= 80) {
        grade = "A";
    } else if (marks >= 70) {
        grade = "B";
    } else if (marks >= 60) {
        grade = "C";
    } else if (marks >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    let record = {
        id: Date.now(),
        studentId: student.id,
        name: student.name,
        subject: subject,
        marks: marks,
        grade: grade
    };

    grades.push(record);

    localStorage.setItem("grades", JSON.stringify(grades));

    document.getElementById("studentMarks").value = "";
    document.getElementById("gradeSubject").value = "";

    displayGrades();

    alert("Grade added successfully!");
}

function displayGrades() {

    let list = document.getElementById("gradeList");

    list.innerHTML = "";

    grades.forEach(item => {

        list.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.subject}</td>
                <td>${item.marks}</td>
                <td>${item.grade}</td>
                <td>
                    <button onclick="deleteGrade(${item.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteGrade(id) {

    grades = grades.filter(g => g.id !== id);

    localStorage.setItem("grades", JSON.stringify(grades));

    displayGrades();
}

loadGradeStudents();
displayGrades();
// Fee Management

let fees = JSON.parse(localStorage.getItem("fees")) || [];

function loadFeeStudents() {
    let select = document.getElementById("feeStudent");

    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {
        select.innerHTML += `
            <option value="${student.id}">${student.name}</option>
        `;
    });
}

function addFee() {
    let studentId = document.getElementById("feeStudent").value;
    let feeType = document.getElementById("feeType").value;
    let amount = document.getElementById("feeAmount").value;
    let status = document.getElementById("feeStatus").value;
    let date = document.getElementById("feeDate").value;

    let student = students.find(s => s.id == studentId);

    if (!student || !feeType || !amount || Number(amount) <= 0 || !date) {
        alert("Please enter all fee details correctly!");
        return;
    }

    let fee = {
        id: Date.now(),
        student: student.name,
        feeType: feeType,
        amount: amount,
        status: status,
        date: date
    };

    fees.push(fee);

    localStorage.setItem("fees", JSON.stringify(fees));

    displayFees();

    document.getElementById("feeStudent").value = "";
    document.getElementById("feeType").value = "";
    document.getElementById("feeAmount").value = "";
    document.getElementById("feeStatus").value = "Paid";
    document.getElementById("feeDate").value = "";
}

function displayFees() {
    let list = document.getElementById("feeList");
    list.innerHTML = "";

    fees.forEach(fee => {
        list.innerHTML += `
            <tr>
                <td>${fee.student}</td>
                <td>${fee.feeType}</td>
                <td>₹${fee.amount}</td>
                <td>${fee.status}</td>
                <td>${fee.date}</td>
                <td>
                    <button onclick="deleteFee(${fee.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteFee(id) {
    fees = fees.filter(fee => fee.id !== id);

    localStorage.setItem("fees", JSON.stringify(fees));

    displayFees();
}

loadFeeStudents();
displayFees();
// Timetable Management

let timetable = JSON.parse(localStorage.getItem("timetable")) || [];

function addTimetable() {
    let className = document.getElementById("timeClass").value;
    let subject = document.getElementById("timeSubject").value;
    let teacher = document.getElementById("timeTeacher").value;
    let day = document.getElementById("timeDay").value;
    let start = document.getElementById("timeStart").value;
    let end = document.getElementById("timeEnd").value;

    if (!className || !subject || !teacher || !day || !start || !end) {
        alert("Please fill all timetable details!");
        return;
    }

    if (start >= end) {
        alert("End time must be later than start time!");
        return;
    }

    let item = {
        id: Date.now(),
        className: className,
        subject: subject,
        teacher: teacher,
        day: day,
        start: start,
        end: end
    };

    timetable.push(item);

    localStorage.setItem("timetable", JSON.stringify(timetable));

    displayTimetable();

    document.getElementById("timeClass").value = "";
    document.getElementById("timeSubject").value = "";
    document.getElementById("timeTeacher").value = "";
    document.getElementById("timeDay").value = "";
    document.getElementById("timeStart").value = "";
    document.getElementById("timeEnd").value = "";
}

function displayTimetable() {
    let list = document.getElementById("timetableList");
    list.innerHTML = "";

    timetable.forEach(item => {
        list.innerHTML += `
            <tr>
                <td>${item.className}</td>
                <td>${item.subject}</td>
                <td>${item.teacher}</td>
                <td>${item.day}</td>
                <td>${item.start}</td>
                <td>${item.end}</td>
                <td>
                    <button onclick="deleteTimetable(${item.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteTimetable(id) {
    timetable = timetable.filter(item => item.id !== id);

    localStorage.setItem("timetable", JSON.stringify(timetable));

    displayTimetable();
}

displayTimetable();
// Parent Communication

let messages = JSON.parse(localStorage.getItem("messages")) || [];

function addMessage() {

    let title = document.getElementById("messageTitle").value;
    let content = document.getElementById("messageContent").value;
    let date = document.getElementById("messageDate").value;

    if (!title || !content || !date) {
        alert("Please fill all details!");
        return;
    }

    let message = {
        id: Date.now(),
        title: title,
        content: content,
        date: date
    };

    messages.push(message);

    localStorage.setItem("messages", JSON.stringify(messages));

    displayMessages();

    document.getElementById("messageTitle").value = "";
    document.getElementById("messageContent").value = "";
    document.getElementById("messageDate").value = "";
}

function displayMessages() {

    let list = document.getElementById("messageList");

    list.innerHTML = "";

    messages.forEach(message => {

        list.innerHTML += `
            <tr>
                <td>${message.title}</td>
                <td>${message.content}</td>
                <td>${message.date}</td>
                <td>
                    <button onclick="deleteMessage(${message.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteMessage(id) {

    messages = messages.filter(message => message.id !== id);

    localStorage.setItem("messages", JSON.stringify(messages));

    displayMessages();
}

displayMessages();
// Reports Management

function generateReport() {

    document.getElementById("reportStudents").innerText =
        students.length;

    document.getElementById("reportTeachers").innerText =
        teachers.length;

    document.getElementById("reportClasses").innerText =
        classes.length;

    document.getElementById("reportAttendance").innerText =
        attendance.length;

    document.getElementById("reportFees").innerText =
        fees.length;

    document.getElementById("reportGrades").innerText =
        grades.length;

    alert("School Report Generated Successfully!");
}
// Login and Registration

let users = JSON.parse(localStorage.getItem("users")) || [];

function registerUser() {

    let name = document.getElementById("registerName").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all registration details!");
        return;
    }

    let existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    document.getElementById("registerName").value = "";
    document.getElementById("registerEmail").value = "";
    document.getElementById("registerPassword").value = "";
}

function loginUser() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        document.getElementById("loginMessage").innerText =
            "Welcome " + user.name + "! Login Successful.";

        alert("Login Successful!");
    } else {
        alert("Invalid Email or Password!");
    }
}
// Dynamic Dashboard

function updateDashboard() {

    document.getElementById("totalStudents").innerText =
        students.length;

    document.getElementById("totalTeachers").innerText =
        teachers.length;

    document.getElementById("totalClasses").innerText =
        classes.length;

    let total = attendance.length;

    let present = attendance.filter(
        record => record.status === "Present"
    ).length;

    let percentage = total === 0
        ? 0
        : Math.round((present / total) * 100);

    document.getElementById("totalAttendance").innerText =
        percentage + "%";
}

updateDashboard();