













//date

let times = document.getElementById("date");

let currentTime = new Date();

times.textContent = currentTime.toDateString();

//content-grid middle
let content=document.getElementById("content");
let lContent=document.getElementById("lContent");

let defaultLContent = lContent.innerHTML;

let pages={
  projects: `<h1>Projects</h1><p class="description">
  <div class="gallery">
        <div class="item">
            <a href="https://github.com/Iush-sub/Expense_tally"><img src="/img/prjset.png" alt="Image 1"></a>
            <div class="caption">Finance-Management</div>
        </div>
        <div class="item">
            <a href="https://github.com/Iush-sub/Bug_editor"><img src="/img/prjset.png" alt="Image 2"></a>
            <div class="caption">Bug-decetor</div>
        </div>
        
        <div class="item">
            <a href="https://github.com/Iush-sub/HTML-edu_clasp"><img src="/img/prjset.png" alt="Image 3"></a>
            <div class="caption">edu-clasp</div>
        </div>
</div>
  </p>`,

  about:`<!-- introduction --><div class="introduction"><h3>
   I'm Aayush — a fullstack devleoper and designer based in Nepal, with a back ground in Computer Engineering.</h3>
    <h4>I enjoy combining thoughtful design with functional development to create meaningful digital expriences. I deliver a satisfactory result with care,intention and strong sense of narrative.</h4>
   </div>

  <div class="speciality"><H1>Speciallity</H1>
   <div class="capsule">
    <h4>1. Web Design</h4>
        <img src="/img/web_design.jpg"><br>
        Desiging elegant website balancing aesthetics and usability. Wheather its a portfolio, landing page, or full site.
    </div><div class="capsule">
    <h4>2. Web Development </h4>
        <img src="/img/web-development.jpg"><br>
        A fully wroking and elegant  website both frontend and backend with the users imagination in the mind. Wheather its a Ecommers, Schools, or Social platform.
    </div><div class="capsule" >
    <h4>3. Photography</h4>
    <img src="/img/photography.jpg"><br>
        Capturing authentic, atmospheric visuals that tells a story. Mostly lifestyle and nature photography for social media content.
    
   </div></div>
   <div class="stacks">
    <h1>Software stacks</h1>
    <p>
       <table>
    <tr>
        <th>Category</th>
        <th>Technologies</th>
    </tr>
    <tr>
        <td>Design</td>
        <td>Figma, Framer</td>
    </tr>
    <tr>
        <td>Frontend</td>
        <td>HTML, CSS, JavaScript</td>
    </tr>
    <tr>
        <td>Backend</td>
        <td>Node.js, Express.js</td>
    </tr>
    <tr>
        <td>Database</td>
        <td>PostgreSQL, SQLite</td>
    </tr>
    <tr>
        <td>Programming</td>
        <td>Python, C++</td>
    </tr>
</table>
    </p>
   </div>`,

  labout:`
  <div class="sec-grid1">
  <h2>
    About me:</h2>
    <br>
    <img src="/img/mainpic.jpeg">

  </div>
   <div class="l-social_media">
                <a href="https://github.com/Iush-sub"> <i class="fa-brands fa-github"></i></a><br>
                <a href="#"> <i class="fa-brands fa-linkedin"></i></a><br>
                <a href="#"> <i class="fa-brands fa-instagram"></i></a><br>

            </div>
            
            <div class="hobby">
                <div class="hobby_item">Web design</div><br>
                <div class="hobby_item">Graphic design</div><br>
                <div class="hobby_item">Music</div> <br>
                <div class="hobby_item">Photography</div><br>
            </div>`,

  contact:`
  <div id="contact">
  <div class="introduction" style="color:black">
      <h1>
        Reach out.
      </h1>
      <p>
        I'd love to hear from you. Whether you're looking to collabrate on a new project or simply say hello.
      </p></div>
      <form id="contactform" class="contactForm">
        <labele for="title">Name</labele>
        <div class="input-box">
        <input
        type="text"
        id="title"
        name="First Name"
        placeholder="John"
        required
    ></div>
    <labele for="title">Email</labele>
    <div class="input-box">
        <input
        type="text"
        id="title"
        name="First Name"
        placeholder="contact@gmail.com"
        required
    ></div>
    <label for="title">Phone</label>
    <div class="input-box">
        <input
        type="tel"
        id="title"
        name="First Name"
        placeholder="+1 (123)456-789"
        required
    ></div>
     <label for="description">Message</label>
     <div class="input-box">
    <textarea
        id="description"
        name="description"
        placeholder="Message"
        required
    ></textarea></div>
    <div>
    <button type="submit" id="msgButton">Send Message</button></div>


    

    

        
      </form>
    </div>

  `

}

//project
document.querySelector(".project").addEventListener("click", () => {
        
        content.innerHTML = pages.projects;
        lContent.innerHTML = defaultLContent; 
    });

//about
document.querySelector(".about").addEventListener("click",()=>
{
    content.innerHTML= pages.about;
    lContent.innerHTML=pages.labout;
})

//contact
document.querySelector(".contact").addEventListener("click",()=>
{
    content.innerHTML= pages.contact;
    lContent.innerHTML = defaultLContent;
    let msgforum = document.getElementById("contactform");

    console.log(msgforum);

    if (msgforum) {
        msgforum.addEventListener("submit", (event) => {
            event.preventDefault();
            msgforum.reset();
            if (document.querySelector(".popup-overlay")) return;
            Change();
            console.log("hello");

           
        });
    } 
})



//popup

 function Change()
            {
    

                const overlay = document.createElement("div");
                overlay.className = "popup-overlay";

                    overlay.innerHTML = `
                        <div class="popup-modal">
                        <h2>Message sent!!</h2>
                        <button id="closePopup">Close</button>
                        </div>`;

                document.body.appendChild(overlay);

                document.getElementById("closePopup").addEventListener("click", () => {
                overlay.remove();
                    });
            }   





