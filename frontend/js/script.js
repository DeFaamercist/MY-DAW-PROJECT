      /* DAW SEARCH BUTTON */
            //   Wait until the HTML page has loaded
       document.addEventListener("DOMContentLoaded", function () {

             // Find the existing HTML elements
             const searchForm =
        document.getElementById("searchForm"
        );
             const searchToggle =
        document.getElementById("searchToggle"
        );
             const searchInput =
        document.getElementById("searchInput");


             //    Check that the search form exists

             if (!searchForm) {
               console.error("Search form not found.");
               return;
             }

             if (!searchToggle) {
               console.error("Search button not found.");
               return;
             }


             //    Open or close the search box when clicked

             searchToggle.addEventListener("click", function () {

          
               if
          (searchForm.classList.contains("active")) {
                     searchInput.focus();
          } else {
               searchInput.value = "";
          }
     });
     
});
