

function SendMail(){
    var params = {
        from_name : document.getElementById("Name").value,
        from_email : document.getElementById("Email").value,
        message : document.getElementById("Message").value
    }
    emailjs.send("service_u8404s4","template_7zbpt5m", params)
        .then(function(res){
            showToast('Message sent successfully.', 'success');
            document.getElementById("Name").value = '';
            document.getElementById("Email").value = '';
            document.getElementById("Message").value = '';
        }, function(err){
            showToast('Failed to send. Please try again.', 'error');
        });
}


function showToast(message, type) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.8rem;
        background: ${type === 'success' ? 'var(--accent)' : '#8B3A3A'};
        color: var(--bg-primary);
        font-family: 'Outfit', sans-serif;
        font-size: 0.8rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        z-index: 999;
        opacity: 0;
        transition: opacity 0.4s ease;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.style.opacity = '1');
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}
const contactSubmitBtn = document.querySelector(".contact-submitbtn");

contactSubmitBtn.addEventListener('click', function() {
    SendMail();
});


window.addEventListener("scroll", setScrollVar)
window.addEventListener("resize", setScrollVar)

function setScrollVar() {
  const htmlElement = document.documentElement
  const percentOfScreenHeightScrolled =
    htmlElement.scrollTop / htmlElement.clientHeight
  // console.log(Math.min(percentOfScreenHeightScrolled * 100))
  htmlElement.style.setProperty(
    "--scroll",
    Math.min(percentOfScreenHeightScrolled * 100)
  )
}

setScrollVar()


const observer = new IntersectionObserver ( (entries) => {
    entries.forEach((entry) => {
        console.log(entry)
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden') ;
hiddenElements.forEach((el) => observer.observe(el));



const text = document.querySelector('.sec-text');

const textLoad = () => {
    setTimeout(() => {
        text.textContent = "Aluminium";
    }, 0);
    
    setTimeout(() => {
        text.textContent = "Facade";
    }, 3000);
    
    setTimeout(() => {
        text.textContent = "Doors";
    }, 6000);
    
    setTimeout(() => {
        text.textContent = "Aluminium Window";
    }, 9000);
    
    setTimeout(() => {
        text.textContent = "Glass Curtain Wall";
    }, 12000);
    
    setTimeout(() => {
        text.textContent = "Window Wall";
    }, 15000);
    
    setTimeout(() => {
        text.textContent = "ACP";
    }, 18000);
    
    setTimeout(() => {
        text.textContent = "UPVC Glass & Window";
    }, 21000);
    
    setTimeout(() => {
        text.textContent = "Frameless Glass Partition";
    }, 24000);
    
    setTimeout(() => {
        text.textContent = "Suspended Glass";
    }, 27000);
    
    setTimeout(() => {
        text.textContent = "Frameless Door";
    }, 30000);
    
    setTimeout(() => {
        text.textContent = "Automatic Door Partition";
    }, 33000);
    
    setTimeout(() => {
        text.textContent = "Plafond Gypsum Steel";
    }, 36000);
    
    setTimeout(() => {
        text.textContent = "Plafond Stainless Steel";
    }, 39000);
    
}

textLoad();
setInterval(textLoad, 42000);


// const img = [
//     "url('./images/projects/SDH.png')",
//     "url('./images/projects/UnivMalang.jpg')",
//     "url('./images/projects/Polda-sulteng.jpg')",
    
//     "url('./images/projects/RichPalaceSBY.jpg')",
//     "url('./images/projects/RSUDSumberjo.jpg')",
//     "url('./images/projects/berryBiz.jpg')",

//     "url('./images/projects/TheMajNusaDua.jpg')",
//     "url('./images/projects/ClubBaliMirage.JPEG')",
//     "url('./images/projects/GORMerdekaSukabumi.jpg')",

//     "url('./images/projects/66Suites.jpg.avif')",
//     "url('./images/projects/AnantaLegian.jpg')",
//     "url('./images/projects/hangtuah.jpg')"
// ]

// const title = [
//     "Sekolah Dian Harapan",
//     "Universitas Malang",
//     "Polda Sulteng",
    
//     "Hotel Rich Palace SBY",
//     "RSUD Sumberrejo",
//     "Hotel Berry Biz Bali",
    
//     "The Maj Nusa Dua",
//     "Club Bali Mirage",
//     "GOR Merdeka Sukabumi",

//     "66 Suites & Residence",
//     "Hotel Ananta Legian",
//     "Univ Hang Tuah"
// ]


// const titleText1 = document.querySelectorAll(".title1");
// const titleText2 = document.querySelectorAll(".title2");
// const titleText3 = document.querySelectorAll(".title3");

// const picture1 = document.querySelectorAll('.picture1');
// const picture2 = document.querySelectorAll('.picture2');
// const picture3 = document.querySelectorAll('.picture3');

// const year2022 = document.querySelector('.year2022');
// const year2020 = document.querySelector('.year2020');
// const year2018 = document.querySelector('.year2018');
// const year2016 = document.querySelector('.year2016');

// function updateContent(pictures, titles) {
    
//     for(var i = 0;i < titleText1.length; i++){
//         picture1[i].style.backgroundImage = pictures[0];
//         picture2[i].style.backgroundImage = pictures[1];
//         picture3[i].style.backgroundImage = pictures[2];

//         titleText1[i].textContent = titles[0];
//         titleText2[i].textContent = titles[1];
//         titleText3[i].textContent = titles[2];

//     }

// }

// // Event listeners for the year buttons
// year2022.addEventListener('click', function() {
//     updateContent([img[0], img[1], img[2]], [title[0], title[1], title[2]]);
// });

// year2020.addEventListener('click', function() {
//     updateContent([img[3], img[4], img[5]], [title[3], title[4], title[5]]);
// });

// year2018.addEventListener('click', function() {
//     updateContent([img[6], img[7], img[8]], [title[6], title[7], title[8]]);
// });

// year2016.addEventListener('click', function() {
//     updateContent([img[9], img[10], img[11]], [title[9], title[10], title[11]]);
// });

// let i = 0;

// const intervalId = setInterval(() => {
    
//     projectContainer.style.backgroundImage = img[i];
//     titleText.textContent = title[i]
//     i++;
//     if (i > 2) {
//         i = 0;
//     }
// }, 5000); 




const projectText = document.querySelector('.project-text');
const section3 = document.querySelector('.section3');
const section4 = document.querySelector('.section4');

const section4Observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            projectText.classList.add('fade-out');
        } else if (entry.boundingClientRect.top > 0) {
            // section4 is below the viewport — user scrolled back up
            projectText.classList.remove('fade-out');
        }
        // if top <= 0, section4 is above viewport (user scrolled past) — do nothing
    });
}, { threshold: 0.20 });

section4Observer.observe(section4);

window.addEventListener('scroll', () => {
    const section3Rect = section3.getBoundingClientRect();
    const textHeight = projectText.offsetHeight;
    const centerY = window.innerHeight / 2 - textHeight / 2;

    // Scale: grows from 1.0 to 1.4 the further you scroll past center
    const scrolledPastCenter = Math.max(0, centerY - section3Rect.top);
    const maxScroll = window.innerHeight;
    const scrollProgress = Math.min(scrolledPastCenter / maxScroll, 1);
    const scale = 1 + scrollProgress * 0.4;
    const offsetTop = window.innerHeight * 0.07

    if (section3Rect.top <= centerY - offsetTop) {
        // Text reached center — fix it there
        projectText.style.position = 'fixed';
        projectText.style.top = '50%';
        projectText.style.left = '50%';
        projectText.style.transform = `translate(-50%, -50%) scale(${scale})`;
    } else {
        // Text still scrolling up from top of section3
        projectText.style.position = 'absolute';
        projectText.style.top = '7vh';
        projectText.style.left = '50%';
        projectText.style.transform = `translateX(-50%) scale(1)`;
    }
});

const section4_5 = document.querySelector('.section4-5');
const section5 = document.querySelector('.section5');
const statsWrapper = document.querySelector('.stats-wrapper');

window.addEventListener('scroll', () => {
    const section5Rect = section5.getBoundingClientRect();
    
    // The point where stats naturally sit = center of section5
    const naturalCenter = section5Rect.top + section5.offsetHeight / 2;
    const viewportCenter = window.innerHeight / 2;
    
    // Total scroll distance from first appearance to landing
    const totalTravel = window.innerHeight / 2 + section5.offsetHeight / 2;
    const scrolledIn = window.innerHeight - section5Rect.top;
    const scrollProgress = Math.min(Math.max(scrolledIn / totalTravel, 0), 1);
    const scale = 1.4 - scrollProgress * 0.4;

    if (naturalCenter <= viewportCenter) {
        // Stats have reached their natural position — land them
        statsWrapper.style.position = '';
        statsWrapper.style.top = '';
        statsWrapper.style.left = '';
        statsWrapper.style.transform = '';
        // statsWrapper.style.opacity = '1';
    } else if (section5Rect.top <= window.innerHeight) {
        // Section5 entering viewport — fix stats at center, scaling down
        statsWrapper.style.position = 'fixed';
        statsWrapper.style.top = '50%';
        statsWrapper.style.left = '50%';
        statsWrapper.style.transform = `translate(-50%, -50%) scale(${scale})`;
        // statsWrapper.style.opacity = '1';
    } else {
        // Not visible yet — reset
        // statsWrapper.style.position = '';
        // statsWrapper.style.transform = '';
        // statsWrapper.style.opacity = '0';
        
    }
});

const section4_5Observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            statsWrapper.classList.add('fade-in');
        } else if (entry.boundingClientRect.top > 0) {
            // section4 is below the viewport — user scrolled back up
            statsWrapper.classList.remove('fade-in');
        }
        // if top <= 0, section4 is above viewport (user scrolled past) — do nothing
    });
}, { threshold: 0.01 });

section4_5Observer.observe(section4_5);

(function($) {


      // Make elements equal to the viewport height.
      function setToViewportHeight(selector, forceViewportMax) {
        var viewportHeight = window.innerWidth < 900 ? $(window).innerHeight() + 2000 : $(window).innerHeight();

        $(selector).each(function() {
          var height = $(this).height();

          if (forceViewportMax == true) {
            if (height < viewportHeight) {
              $(this).height(viewportHeight);
            }
          } else {
            $(this).css('min-height', viewportHeight + "px");
          }
        });
      }

      // Reverse scroll of the middle column in the Image Column Grid.
      var reverseScroll = (function() {

        var selector = '.image-column-grid .reverse';
        var selectorNotReverse = '.image-column-grid .column:not(.reverse)';
        var wrapSelector = '.image-column-grid';
        var fixedOffsetEdge = 0;

        var setupBindings = function() {

          // Regular column element(s)
          $(selectorNotReverse).each(function(index, el) {
            var startOffset = window.innerHeight - fixedOffsetEdge;
            $(el).css('margin-top', startOffset + "px");
            $(el).css('margin-bottom', startOffset + "px");
          });

          // Reversed column element(s)
          $(selector).each(function(index, el) {
            var container = $(el).closest(wrapSelector);
            if ($(container).length == 0) { return; }

            var wrapHeight = $(container).outerHeight();
            var elHeight = $(el).outerHeight();
            var firstChildHeight = $('*:first-child', el).outerHeight();
            var lastChildHeight = $('*:last-child', el).outerHeight();

            var scrollTotal = (wrapHeight + elHeight) - fixedOffsetEdge + 100;

            $(el).css('top', (-elHeight + fixedOffsetEdge) + "px");

            $(window).on('scroll', function() {
              if (isScrolledIntoView($(container)[0], false) && wrapHeight > 0) {

                var scrollStart = window.innerHeight;

                var containerOffset = $(container).offset().top;
                if (containerOffset < window.innerHeight) {
                  scrollStart = window.innerHeight - containerOffset;
                }

                var elemTop = $(container)[0].getBoundingClientRect().top;

                var minToStartScroll = fixedOffsetEdge;
                if (scrollStart > minToStartScroll) {
                  minToStartScroll = scrollStart;
                }
                var percentScrolled = (window.innerHeight - elemTop - minToStartScroll) / (wrapHeight - window.innerHeight + lastChildHeight + fixedOffsetEdge);

                if (percentScrolled < 0) { percentScrolled = 0; }
                if (percentScrolled > 1) { percentScrolled = 1.0; }

                var newMargin = (scrollTotal * percentScrolled);
                $(el).css('transform', 'translateY(' + newMargin + 'px)');
              }
            });
          });

        }; // end setupBindings

        var init = function() {
          setupBindings();
        };

        return {
          init: init
        };
      })();


      // Check if element is scrolled into view.
      function isScrolledIntoView(el, fullyInView) {
        var elemTop = el.getBoundingClientRect().top;
        var elemBottom = el.getBoundingClientRect().bottom;
        var isVisible = false;

        if (fullyInView == true) {
          isVisible = (elemTop >= 0) && (elemBottom <= window.innerHeight);
        } else {
          isVisible = elemTop <= window.innerHeight;
        }
        return isVisible;
      }

      // INIT
      setToViewportHeight('.viewport-height', false);
      reverseScroll.init();

      // Window Resize
      $(window).resize(function() {
        setToViewportHeight('.viewport-height', false);
        reverseScroll.init();
      });

    })(jQuery);