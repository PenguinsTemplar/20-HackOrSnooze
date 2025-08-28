Esitmated time : 10 - 15 hours | Total time: 10 hours
08/19/2025: 
    I.  Read through the project
        a. took a coup of passes through it to get the jist
        b. it's essentially a news site with a user account to filter content
        c. all of the data is on an outside source, and brought in via api call, including user and story data
    II. Downloaded and setup up test files.
        a. Downloaded the files, which was an index page, css and several js files.
        b. The "Hack or Snooze API" site was migrated to a different platform, but the
            url reference in the code was left pointing to the old site.  becan functioning once
            the URL was corrected.
        c. Resumed study of prepared site.
    III. Send story to the backend.
        a. first task is to create a function to submit a story to the backend.
        b. must create addStory, it's in the models.js file in the storyList class
        c. generated a user accout, DingoFish with password password
        d. doesn't appear to be a UI method to submit a story, so it looks like maybe a console option?
08/20/2025
    I. Planning
        a. addStory design
            i. must contain a title, author, and a url.
            ii. axios.post(https://hack-or-snooze-api.onrender.com/,[title,author,url])
            iii. made the first function work as defined, needed the token, and had a lot of typos
08/21/2025
    I. Planning - UI form submit for new story.
        a. needs to be a hidden area DOM element
        b. I think I should(?) have a newstory css?  or should I just put it in stories?
        c. Form needs to prep text boxes into a API postable format calling the addStory function.
08/22/2005
    I.  Today's goals
        A. Get the form Submit UI properly showing and hiding
        
        B. Get The Form Submit "submit" button working.
        
        C. I'm stuck on something I don't know, need to figure out why stuff is breaking when I try to add.
            i. Seems to have something to do with the live server vs the python server; live server was probably monkeying things up a bit.

            ii. That seems to have been the issue.  it kinda looks like it's working right, enough to move on.
08/25/2025
    I.  Looking at the submit form
        A.  need to make a submit button click feature

        B.  Got hung up on where to put the functions, reviewing the       
            driections said that they need to be in nav.js for the hide function and stories for the add story function.
08/26/2025  - 3 hour
    I.  HTML Form - in index.html, hidden
        A. Done
    II. Submit tab/link - on the nav bar
        A. Done
    III. Show submit function in nav.js to hide other elements and display
        the submit form.
        A. Done
    IV. Submit New Story function in stories.js.
        A. Created initial function, failing to POST.
            i. moved the functions around, still looks like I need the submit story function in the StoryList.
            
            ii. function works in the console, but doesn't in the UI; seems to be that it's in the wrong location in the file.
            
            iii. Issue appeared to be with something cached in the browser, ctrl + 5 cleared it out.  it now works; probably need to send it back to the story page after submit
        B. Seems to work properly now, I'm having some problems with the cached logged in user feature.
    V.  Favorite/Unfavorite and Delete functions
        A. put in the HTML
        B. Added a star icon to the list.
            i. Star icon isn't showing automatically after login, does show when I refresh
        C. Functions put in and attached to the star; properly toggling.
    VI. Favorite list
        A. In and working, typo's held me up for a bit.  Missed the # on the DOM selector.
    VII. User is being automatically logged out on page load, clearing the local files.
        A. Near as I can tell I can't fix this.
    VIII. Delete stories is next, gonna be a POST call.  Need the delete button attached to the Li, grab the story ID on click, prompt for confirmation and then call the API to remove it.
08/26/2025
    I.  Delete Stories
        A. Needs an icon - (delStoryIco) (use Unicode)
            i. Icon placed, need to use the unicode instead of the literal so it renders properly.
        B. Needs an icon click event (delStory)
            i.  Near as I can tell, I don't have delete permissions.  It might be something to do with token generation?
        C. Token is definately exipired every refresh, thats the only way that local storage is getting cleared.
    II.  Gonna put this on ice, finish the CSS and post the project.