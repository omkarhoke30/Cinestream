       function scrollRow(id, dir) {
            const row = document.getElementById(id);

            const scrollAmount = row.offsetWidth * 0.9; // almost full screen

            row.scrollBy({
                left: dir * scrollAmount,
                behavior: "smooth"
            });
        }
        const carousel = document.querySelector(".movie-header-page-slider");

        let scrollAmount = 0;

        function autoSlide() {

            scrollAmount += 1000;

            if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
                scrollAmount = 0;
            }

            carousel.scrollTo({
                left: scrollAmount,
                behavior: "smooth"
            });

        }

        setInterval(autoSlide, 3000);


//  slides in tv shows 
        let slides = document.querySelectorAll('.tvshow-slide');
        let dots = document.querySelectorAll('.dot');
        let index = 0;
        function showslide(i) {
            slides.forEach(el => {
                el.classList.remove('active')
            })
            dots.forEach(c => {
                c.classList.remove('active')
            })
            slides[i].classList.add('active');
            dots[i].classList.add('active');

        }
        //  auto slide 

        setInterval(() => {
            index=(index+1)%slides.length;
            showslide(index)
        }, 5000);

        // nex / pre 

        document.querySelector('.tvshow-next').addEventListener("click", () => {
            index = (index + 1) % slides.length;
            showslide(index);
        })
        document.querySelector('.tvshow-prev').addEventListener("click", () => {
            index = (index - 1 + slides.length) % slides.length;
            showslide(index);
        })

        // dots 

        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                index = i;
                showslide(index)
            })
        })

// tab content shows 
         const buttons = document.querySelectorAll(".tab-btn");
        const contents = document.querySelectorAll(".tab-content");

        buttons.forEach(btn => {
            btn.addEventListener("click", () => {

                // remove active from all buttons
                buttons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                // hide all content
                contents.forEach(c => c.classList.remove("active"));

                // show selected content
                const tab = btn.getAttribute("data-tab");
                document.getElementById(tab).classList.add("active");
            });
        });
// Newsletter subscription
const newsletterBtn = document.querySelector('[data-testid="newsletter-btn"]');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', function() {
        const emailInput = document.querySelector('[data-testid="newsletter-input"]');
        const email = emailInput.value;
        if (email) {
            alert('Thank you for subscribing!');
            emailInput.value = '';
        }
    });
}





