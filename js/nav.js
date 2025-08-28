"use strict";

/******************************************************************************
 * Handling navbar clicks and updating navbar
 */

/** Show main list of all stories when click site name */

function navAllStories(evt) {
  console.debug("navAllStories", evt);
  hidePageComponents();
  putStoriesOnPage();
}

$body.on("click", "#nav-all", navAllStories);

/** Show login/signup on click on "login" */

function navLoginClick(evt) {
  console.debug("navLoginClick", evt);
  hidePageComponents();
  $loginForm.show();
  $signupForm.show();
}

$navLogin.on("click", navLoginClick);

/** When a user first logins in, update the navbar to reflect that. */

function updateNavOnLogin() {
  console.debug("updateNavOnLogin");
  $(".main-nav-links").show();
  $navLogin.hide();
  $navLogOut.show();
  $navUserProfile.text(`${currentUser.username}`).show();
}
/* When a user clicks on the "submit" nav option, reveal the form  */

function navSubmitClick(evt) {
  console.debug("navSubmitClick", evt);
  hidePageComponents();
  $submitForm.show();
}

$navSubmit.on("click", navSubmitClick);


// nav favorites functionality, added DOM selector to the main file


function navShowFavorites() {
  console.debug("navShowFavorites");

  // This is the crucial line to hide other page sections
  hidePageComponents();

  // Check if a user is logged in
  if (!currentUser) {
    alert("Please log in to view your favorites!");
    return;
  }

  // Call the function to display favorite stories
  putFavoritesListOnPage();
}

$navFavorites.on("click", navShowFavorites);