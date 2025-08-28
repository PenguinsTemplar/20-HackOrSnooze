"use strict";

// This is the global list of the stories, an instance of StoryList
let storyList;

/** Get and show stories when site first loads. */

async function getAndShowStoriesOnStart() {
  storyList = await StoryList.getStories();
  $storiesLoadingMsg.remove();

  putStoriesOnPage();
}

/**
 * A render method to render HTML for an individual Story instance
 * - story: an instance of Story
 *
 * Returns the markup for the story.
 */

function generateStoryMarkup(story) {
  // console.debug("generateStoryMarkup", story);

  const hostName = story.getHostName();
  const showFavoriteIcon = Boolean(currentUser);
  const isFavorite = currentUser ? currentUser.isFavorite(story) : false;
  const isLoggedIn = Boolean(currentUser);
  const starIcon = isFavorite ? '★' : '☆'; // Solid star vs. outline star
  const delIcon = '&#128465;';

  return $(`
    <li id="${story.storyId}">
      ${showFavoriteIcon ? `<span class="favorite-toggle">${starIcon}</span>` : ""}
      <a href="${story.url}" target="_blank" class="story-link">
        ${story.title}
      <small class="story-hostname">(${hostName})</small></a>
       ${isLoggedIn ? `<span class="del-icon"><b> ${delIcon}</b></span>` : ""}
      <small class="story-author">by ${story.author}</small>
      <small class="story-user">posted by ${story.username}</small>
    </li>
  `);
}

/** Gets list of stories from server, generates their HTML, and puts on page. */

function putStoriesOnPage() {
  console.debug("putStoriesOnPage");

  $allStoriesList.empty();

  // loop through all of our stories and generate HTML for them
  for (let story of storyList.stories) {
    const $story = generateStoryMarkup(story);
    $allStoriesList.append($story);
  }

  $allStoriesList.show();
}

async function newStory(evt) {
  console.debug("submit story", evt);
  evt.preventDefault();

  // Get the values from the form inputs
  const title = $("#title-text").val();
  const author = $("#author-text").val();
  const url = $("#url-text").val();

  // Create an object with the new story's data
  const newStoryData = { title, author, url };

  // Call the addStory method on the storyList instance, passing the user and new story data
  const newStoryInstance = await storyList.addStory(currentUser, newStoryData);

  // Generate the HTML for the new story and prepend it to the list
  const $newStoryMarkup = generateStoryMarkup(newStoryInstance);
  $allStoriesList.prepend($newStoryMarkup);

  // Hide the form and reset it
  $submitForm.trigger("reset");
}


$submitForm.on("submit", newStory);

// add a favorite toggle click to the stories section


$allStoriesList.on("click", ".favorite-toggle", async function (evt) {
  if (!currentUser) {
    alert("Login for favs");
    return;
  }

  console.log("click")

  const $target = $(evt.target);
  const $storyLi = $target.closest("li");
  const storyId = $storyLi.attr("id");

  const story = storyList.stories.find(s => s.storyId === storyId);

  if ($target.text() === '★') {
    await currentUser.removeFavorite(story);
    $target.text('☆')
  }
  else {
    await currentUser.addFavorite(story);
    $target.text('★')

  }
});



/* Show favorite stories on page. */

function putFavoritesListOnPage() {
  console.debug("putFavoritesListOnPage");


  $allStoriesList.empty();

  if (currentUser.favorites.length === 0) {
    $allStoriesList.append("<h5>No favorites added yet!</h5>");
  } else {
    for (const story of currentUser.favorites) {
      const $story = generateStoryMarkup(story);
      $allStoriesList.append($story);
    }
  }

  $allStoriesList.show();
}

$allStoriesList.on("click", ".del-icon", async function (evt) {
  console.log(`del click ${evt}`)
  // Find the closest parent <li> element
  const $storyLi = $(evt.target).closest("li");

  const storyId = $storyLi.attr("id");

  await storyList.removeStory(storyId);

  // // Remove the <li> element from the UI
  $storyLi.remove();
});