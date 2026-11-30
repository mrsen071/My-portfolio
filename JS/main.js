document.getElementById("year").textContent = new Date().getFullYear();
//navigation active
const navLinks = document.querySelectorAll(".nav-links a")
navLinks.forEach((link)=>{
    link.addEventListener('click',
    function(){
            navLinks.forEach((item)=>{
                item.classList.remove('active')
            });
            this.classList.add('active');
        }
    );
});


