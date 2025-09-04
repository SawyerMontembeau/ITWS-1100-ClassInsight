$(document).ready(function () {
    // Get parameters from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('query')?.toLowerCase() || ''; // Search query
    const major = urlParams.get('major')?.toLowerCase() || ''; // Selected major

    // Load JSON file
    $.ajax({
        type: "GET",
        url: "../Resources/courses.json",
        dataType: "json",
        success: function (responseData, status) {
            let output = "";

            // Iterate through the subjects and their courses
            responseData.forEach((subject) => {
                // subject code set to lower case to avoid unnecessary errors
                const subjCode = subject.code.toLowerCase();

                // If the major matches or is empty, process its courses
                if (major === "" || subjCode.includes(major)) {
                    subject.courses.forEach((course) => {
                        const courseTitle = course.title.toLowerCase();

                        // Check if the course matches the search term
                        if (query === "" || courseTitle.includes(query)) {
                            //build output for search results
                            output += `
                                <div class="course">
                                    <div class="left"><a href="Result/course-template.html?id=${course.id}">${course.id}: ${course.title}</a></div>
                                    <div class="right">
                                
                                        <button class="bookmarkBtn" data-course-id="${course.id}">
                                            Bookmark Course
                                        </button>
                                    </div>
                                </div>
                            `;
                        }
                    });
                }
            });

            // Show a message if no results
            if (output === "") {
                output = `<p>No results found for "${query}" in "${major}".</p>`;
            }

            // output results
            $('#SearchOutput').html(output);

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
        },
    });
});
