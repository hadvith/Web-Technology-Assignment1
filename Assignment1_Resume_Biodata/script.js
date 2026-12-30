// Clear saved form data only when the browser page is refreshed.
const navigationEntry = performance.getEntriesByType("navigation")[0];
if (navigationEntry && navigationEntry.type === "reload") {
  sessionStorage.removeItem("studentDetails");
}

$(document).ready(function () {
  // Dark Mode toggle
  if (localStorage.getItem("portfolioTheme") === "dark") {
    $("body").addClass("dark");
    $("#themeToggle").text("Light Mode");
  }

  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark");
    const isDark = $("body").hasClass("dark");
    localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
  });

  // Load saved details and populate the current page.
  const saved = sessionStorage.getItem("studentDetails");
  const data = saved ? JSON.parse(saved) : {};

  if ($("#detailsForm").length && saved) {
    Object.keys(data).forEach(function (key) {
      const field = $("#detailsForm [name='" + key + "']");
      if (field.length) field.val(data[key]);
    });
    $("#homeName").text(data.fullName || "Your Name");
  }

  if ($("#resumeContent").length) {
    $("#resumeName").text(data.fullName || "Your Name");
    $("#resumeContact").text([data.email, data.phone].filter(Boolean).join(" | ") || "Email | Phone");
    $("#resumeObjective").text(data.objective || "Add your career objective from the home page.");
    $("#resumeEducation").text(data.education || "Add your education details from the home page.");
    $("#resumeProjects").text(data.projects || "Add your project details from the home page.");

    const skills = (data.skills || "").split(",").map(s => s.trim()).filter(Boolean);
    $("#resumeSkills").empty();
    if (skills.length) {
      skills.forEach(skill => $("<span>").addClass("tag").text(skill).appendTo("#resumeSkills"));
    } else {
      $("<span>").addClass("tag").text("Add skills").appendTo("#resumeSkills");
    }
    $("#resumeContent").hide().fadeIn(450);
  }

  if ($(".biodata-table").length) {
    $("#bioName").text(data.fullName || "Not provided");
    $("#bioDob").text(data.dob || "Not provided");
    $("#bioGender").text(data.gender || "Not provided");
    $("#bioFather").text(data.fatherName || "Not provided");
    $("#bioNationality").text(data.nationality || "Not provided");
    $("#bioLanguages").text(data.languages || "Not provided");
    $("#bioEmail").text(data.email || "Not provided");
    $("#bioPhone").text(data.phone || "Not provided");
    $("#bioHobbies").text(data.hobbies || "Not provided");
    $("#bioEducation").text(data.education || "Not provided");
    $("#bioAddress").text(data.address || "Not provided");
    $("#bioPlace").text(data.place || "__________");
  }

  // Save form values as one JSON object in sessionStorage.
  $("#detailsForm").on("submit", function (event) {
    event.preventDefault();
    const values = {};
    $(this).serializeArray().forEach(function (item) {
      values[item.name] = item.value.trim();
    });

    if (!values.fullName || !values.email || !values.phone) {
      $("#formMessage").text("Please fill in all required fields.");
      return;
    }

    sessionStorage.setItem("studentDetails", JSON.stringify(values));
    $("#homeName").text(values.fullName);
    $("#formMessage").text("Details saved successfully. Open Resume or Bio-Data from the navigation menu.");
  });

  // Sample details for quick demonstration. Replace these with your own details.
  $("#sampleBtn").on("click", function () {
    const sample = {
      fullName:"Sample Student", email:"student@example.com", phone:"9876543210",
      dob:"2005-01-15", gender:"Male", fatherName:"Sample Father",
      nationality:"Indian", languages:"English, Kannada", address:"Bengaluru, Karnataka",
      objective:"To build my knowledge and skills in computer science and contribute to useful software projects.",
      education:"B.E. Computer Science and Engineering - Sample College - 2024 to 2028",
      skills:"HTML, CSS, JavaScript, Python", projects:"Student Portfolio Website - A website created using HTML, CSS and JavaScript.",
      hobbies:"Reading, sports", place:"Bengaluru"
    };
    Object.keys(sample).forEach(key => $("#detailsForm [name='" + key + "']").val(sample[key]));
    $("#homeName").text(sample.fullName);
    $("#formMessage").text("Sample details filled. Click Save Details to use them.");
  });
});
