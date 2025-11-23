# TechEd_Week_1_Assignment

Building a splash page to practice basic HTML and CSS skills as part of the Tech Educators Software Development Bootcamp

**What requirements did you achieve?**
I believe I have managed to achieve all of the basic requirements for the project. However, I have struggled a bit with making the background images "dynamic" and responsive to the size of the browser. The background images are full on a laptop/computer screen, but when changing the width of the viewport to mimic a phone screen, I haven't been able to figure out how to make the images adapt to the new smaller size.

I have done a couple of the stretch goals, like adding the back to top button, using hover effects on buttons and links, and added social media icons to the footer.

**Were there any requirements or goals that you were unable to achieve?**
I did try and add background music which played automatically upon the browser loading, but it did not work. I decided not to implement this stretch goal in the end (see reason in next question).

**If so, what was it that you found difficult about these tasks?**
I did some further reading into why the background music would not play automatically when the web page has loaded, and it seemed that this function is blocked by most browsers as it represents bad UI/UX if it plays automatically. I tried to amend the event listener in JavaScript from "page loaded" to a mouse movement, but this also did not work. For some reason, it only worked when clicking somewhere on the website.

**Additional reflections:**
I found making the nav bar in the header responsive to the size of the browser size really difficult. Initially, when making the browser smaller, the links were all overlapping with each other. I did some Google searching and refreshed my memory of flexbox, so I hope that the code I used for the final page was a good way of doing it.

I think that the nav bar (when hovering over) is still a bit janky. I tried using both border-box and content-box but either way, something gets bigger or smaller. I'm not sure whether to try using the transform property on hovering so it looks better?

I created my own logo using the Kittl logo maker and I really like the effect of the moderately-transparent header, but the contrast between the header and the smaller writing "Lincolnshire" in the logo is not very accessible/readable. Next time I will need to use different colors when creating my logo (maybe have a color scheme picked out already).

Although it was a stretch goal, I really wanted to learn how to add the social media icons to the page. I found the code easily enough, but struggled with using CSS to readjust the size of them - they are still quite small on the page. I feel like the code I used didn't fit as neatly into my HTML and CSS structures as I would have liked them to. Each one was already assigned a class and I found it hard to pick the right thing when styling them with CSS. I assigned them originally with the same class as my "footer-a" anchor tags but any styling I applied to this class didn't work for the social media icons.

I am still trying to get my head around absolute and relative positioning, and em vs rem and what the values mean for sizing. The positioning mostly looks nice on a big browser like a laptop, but not so good on a smaller screen like a phone.
