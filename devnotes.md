Esitmated time: 5 hours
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
    I. Planning - UI form submit for 