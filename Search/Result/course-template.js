
function reviewHelper(event){
    event.preventDefault();
    const formData = new FormData(document.getElementById('reviewForm'));
    fetch('review.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        console.log(data);
        alert("Form submitted successfully!");
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
window.reviewHelper = reviewHelper;

function reviewBuilder(courseid) {
    let bodyData = `courseid=${courseid}`;
    fetch('reviewBox.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'  // Make sure the correct content type is set
        },
        body: bodyData
    })
    .then(response => response.text())
    .then(data => {
        
        console.log(data);
        // Insert the PHP response into an HTML element
        $("#commentSection").html(data);
    })
    .catch(error => {
        console.error('Error:', error);
    });
}

$(document).ready(function () {
    // Get the course ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');

    if (!courseId) {
        $('#CourseContent').html(`<p>Course ID not found in the URL.</p>`);
        return;
    }

    // Load JSON files - one for course descriptions and other for section info
    const coursesPromise = $.ajax({
        type: "GET",
        url: "../../Resources/courses.json",
        dataType: "json"
    });

    const catalogPromise = $.ajax({
        type: "GET",
        url: "../../Resources/catalog.json",
        dataType: "json"
    });

    // Wait for both JSON files to load
    $.when(coursesPromise, catalogPromise).done(function (coursesResponse, catalogResponse) {
        const coursesData = coursesResponse[0];
        const catalogData = catalogResponse[0];

        // Find the course details in catalog.json and save to variable
        const catalogEntry = catalogData[courseId];

        if (!catalogEntry) {
            $('#CourseContent').html(`<p>Course with ID "${courseId}" not found.</p>`);
            return;
        }

        // Find course sections in courses.json
        let courseSections = [];
        coursesData.forEach(subject => {
            subject.courses.forEach(course => {
                if (course.id === courseId) {
                    courseSections = course.sections || [];
                }
            });
        });

        // Build the output
        let output = `
            <h1>${catalogEntry.name} (${courseId})</h1>
            <button class="bookmarkBtn" data-course-id="${courseId}">
                Bookmark Course
            </button>
            <p><strong>Description:</strong> ${catalogEntry.description || "No description available."}</p>
        `;
        professors = new Set();

        if (courseSections.length > 0) {
            output += `<h2>Sections:</h2><ul class = "section">`;
            courseSections.forEach(section => {
                const timeslot = section.timeslots[0] || {};
                //building output to be displayed for each section
                output += `
                    <li>
                        <p><strong>Section:</strong> ${section.sec}</p>
                        <p><strong>Instructor:</strong> ${timeslot.instructor || "TBA"}</p>
                        <p><strong>Location:</strong> ${timeslot.location || "TBA"}</p>
                        <p><strong>Dates:</strong> ${timeslot.dateStart || "N/A"} - ${timeslot.dateEnd || "N/A"}</p>
                    </li>
                `;
                professors.add(timeslot.instructor);
            });
            output += `</ul>`;

            output += '<form id="reviewForm" onsubmit="reviewHelper(event)">';
            output += '<select name="professors">';
            for (const prof of professors) {
                output += '<option value="';
                output += prof;
                output += '">' + prof + '</option>';
            }
            output += '</select>';
            output += '<select name="review">';
            for (let i = 1; i <= 5;i++) {
                output += '<option value="';
                output += i;
                output += '">' + i + '</option>';
            }
            output += '</select>';

            output += '<input type="text" name="commentBox" placeholder="Leave a comment">';
            output += `<input type="hidden" name="extraData" value="${courseId}">`;


            output+='<button type="submit" class = "submission">Comment</button></form>';



        } else {
            output += `<p>No sections available for this course.</p>`;
        }
        output += '<?php include "reviewBox.php"?>';
        // Display course details
        $('#CourseContent').html(output);

        // bookmark button functionality
        $('.bookmarkBtn').on('click', function () {
            const courseId = $(this).data('course-id');
            let bookmarks = JSON.parse(localStorage.getItem('bookmarkedCourses')) || [];

            // Add the bookmark if it doesn't already exist
            if (!bookmarks.includes(courseId)) {
                bookmarks.push(courseId);
                localStorage.setItem('bookmarkedCourses', JSON.stringify(bookmarks));
                alert(`${courseId} has been bookmarked.`);
            } else {
                alert(`${courseId} is already bookmarked.`);
            }
        });
    reviewBuilder(courseId);
    }).fail(function (msg) {
        // error handling
        console.error("Error loading JSON files:", msg);
        $('#CourseContent').html(`<p>There was a problem loading course data: ${msg.status} ${msg.statusText}</p>`);
    });
});
