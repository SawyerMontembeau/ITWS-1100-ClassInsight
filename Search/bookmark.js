$(document).ready(function () {
    // Load the JSON file
    $.ajax({
        type: "GET",
        url: "../Resources/courses.json",
        dataType: "json",
        success: function (responseData, status) {
            let output = "";

            // Retrieve bookmarked course IDs from localStorage
            const bookmarks = JSON.parse(localStorage.getItem('bookmarkedCourses')) || [];

            if (bookmarks.length === 0) {
                output = `<p>You have no bookmarked courses.</p>`;
            } else {
                // Iterate through the subjects and their courses
                responseData.forEach((subject) => {
                    subject.courses.forEach((course) => {
                        if (bookmarks.includes(course.id)) {
                            //build the output
                            output += `
                                <div class="course">
                                    <div class="left"><a href="Result/course-template.html?id=${course.id}">${course.id}: ${course.title}</a></div>
                                    <div class="right">
                                        
                                        <button class="removeBookmarkBtn" data-course-id="${course.id}">
                                            Remove Bookmark
                                        </button>
                                    </div>
                                </div>
                            `;
                        }
                    });
                });
            }

            // output bookmarks 
            $('#BookmarkOutput').html(output);

            // remove bookmark button functionality
            $('.removeBookmarkBtn').on('click', function () {
                const courseId = $(this).data('course-id');
                let bookmarks = JSON.parse(localStorage.getItem('bookmarkedCourses')) || [];

                // Remove the bookmark
                bookmarks = bookmarks.filter((id) => id !== courseId);
                localStorage.setItem('bookmarkedCourses', JSON.stringify(bookmarks));

                // Reload the page
                location.reload();
            });
        },
    });
});
