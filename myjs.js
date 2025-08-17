function checkDays() {
    event.preventDefault();

    let bday = document.getElementById("bday").value;
    let msg = document.getElementById("msg");

    if (bday === "") {
        alert("Please select your birthday date");
        msg.innerHTML = "";
        return;
    }

    let today = new Date();
    let thisYear = today.getFullYear();

    let userBday = new Date(bday);
    userBday.setFullYear(thisYear);  // birthday in current year

    // if birthday already passed this year → next year
    if (userBday < today) {
        userBday.setFullYear(thisYear + 1);
    }

    let diff = userBday - today;
    let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (daysLeft === 0) {
        msg.innerHTML = "🎉 Today is your Birthday! Happy Birthday! 🎂";
    } else {
        msg.innerHTML = daysLeft + " days is left for your birthday";
    }
}
