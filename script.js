document.addEventListener("DOMContentLoaded", function(){

    // Initialize EmailJS with new public key
    emailjs.init("NyXRz_68t6WGUqqbr");

    // Page switch
    window.showPage = function(id){
        document.querySelectorAll('.page').forEach(pg => pg.classList.add('hidden'));
        document.getElementById(id).classList.remove('hidden');
        gsap.from("#"+id, {opacity:0, y:50, duration:1});
    }

    // Scroll to section
    window.scrollToSection = function(sectionId){
        document.querySelectorAll('.page').forEach(pg => pg.classList.add('hidden'));
        const section = document.getElementById(sectionId);
        section.classList.remove('hidden');
        section.scrollIntoView({behavior:'smooth'});
    }

    // Contact form submit
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const params = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            mobile: document.getElementById("mobile").value,
            message: document.getElementById("message").value
        };

        Swal.fire({
            title:'Sending...',
            text:'Please wait a moment',
            allowOutsideClick:false,
            didOpen:()=>{ Swal.showLoading(); }
        });

        // ✅ Updated EmailJS Service ID & Template ID
        emailjs.send("service_tit4jzp", "template_kn32b0l", params)
        .then(()=>{
            Swal.fire({
                icon:'success',
                title:'Message Sent!',
                text:'I will get back to you soon.',
                confirmButtonColor:'#3085d6'
            });
            form.reset();
        })
        .catch((err)=>{
            console.error(err);
            Swal.fire({
                icon:'error',
                title:'Oops!',
                text:'Something went wrong. Please try again later.',
                confirmButtonColor:'#d33'
            });
        });
    });

});
