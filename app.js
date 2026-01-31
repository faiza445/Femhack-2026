// Smooth scroll for navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});



// Contact form submission handler
function submitContactForm(e) {

  e.preventDefault();
  alert("Thank you! We will contact you soon 😊");
  e.target.reset();
}

// Redirect button logic
function goToBuilder() {
  window.location.href = "resume-form.html";
}
// Resume Form Submit Handler
document.addEventListener('DOMContentLoaded', function() {
  const resumeForm = document.getElementById('resumeForm');
  console.log('Resume form found:', !!resumeForm);
  
  if (resumeForm) {
    resumeForm.addEventListener('submit', function(e) {
      console.log('Submit button clicked!');
      e.preventDefault();
      
      // Get form values
      const fullName = document.getElementById('fullName')?.value || '';
      const email = document.getElementById('email')?.value || '';
      const phone = document.getElementById('phone')?.value || '';
      const address = document.getElementById('address')?.value || '';
      const summary = document.getElementById('summary')?.value || '';
      const skills = document.getElementById('skills')?.value || '';
      const experience = document.getElementById('experience')?.value || '';
      const education = document.getElementById('education')?.value || '';
      
      console.log('Form values:', { fullName, email, phone, address });
      
      // Update resume preview - check elements exist
      const rName = document.getElementById('r-name');
      const rContact = document.getElementById('r-contact');
      const rSummary = document.getElementById('r-summary');
      const rSkills = document.getElementById('r-skills');
      const rExperience = document.getElementById('r-experience');
      const rEducation = document.getElementById('r-education');
      
      console.log('Preview elements found:', { rName: !!rName, rContact: !!rContact, rSummary: !!rSummary });
      
      if (rName) {
        rName.textContent = fullName || 'Your Name';
        console.log('Updated name to:', rName.textContent);
      }
      if (rContact) {
        rContact.textContent = (email && phone && address) ? 
          `${email} | ${phone} | ${address}` : 'Email | Phone | Address';
        console.log('Updated contact to:', rContact.textContent);
      }
      if (rSummary) rSummary.textContent = summary;
      if (rSkills) rSkills.textContent = skills;
      if (rExperience) rExperience.textContent = experience;
      if (rEducation) rEducation.textContent = education;
      
      // Show success message
      alert("Resume updated successfully! ✓");
    });
  }

  // Download resume as PDF
  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
      const element = document.querySelector('.resume-form');
      if (!element) {
        alert('Resume preview not found!');
        return;
      }

      const fullName = document.getElementById('fullName')?.value || 'Resume';
      const opt = {
        margin: 10,
        filename: `${fullName}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
      };

      // Use html2pdf library (loaded from CDN)
      if (typeof html2pdf === 'undefined') {
        alert('PDF library not loaded. Please reload the page.');
        return;
      }

      html2pdf().set(opt).from(element).save();
    });
  }

  // Theme toggle button
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    // Load saved theme preference
    const savedTheme = localStorage.getItem('resumeTheme') || 'light';
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
      themeToggleBtn.textContent = 'Light Mode';
    }

    themeToggleBtn.addEventListener('click', function() {
      const body = document.body;
      body.classList.toggle('dark-theme');
      
      if (body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = 'Light Mode';
        localStorage.setItem('resumeTheme', 'dark');
      } else {
        themeToggleBtn.textContent = 'Dark Mode';
        localStorage.setItem('resumeTheme', 'light');
      }
    });
  }

    // Signup form handler
    const signupForm = document.getElementById('signupForm');
    console.log('app.js: signupForm element found?', !!signupForm);
    if (signupForm) {
      signupForm.addEventListener('submit', function(e) {
        console.log('app.js: signup submit event');
        try {
          e.preventDefault();
          const username = document.getElementById('username').value.trim();
          const email = document.getElementById('email').value.trim();
          const password = document.getElementById('password').value;
          const messageEl = document.getElementById('message');

          if (!messageEl) console.warn('app.js: message element not found');

          if (!username || !email || password.length < 6) {
            if (messageEl) {
              messageEl.className = 'mt-3 error';
              messageEl.textContent = 'Please fill all fields and use a password with 6+ characters.';
            }
            return;
          }

          //  successful signup
          if (messageEl) {
            messageEl.className = 'mt-3 success';
            messageEl.textContent = 'Account created successfully! Redirecting...';
          }

          // Clear form after short delay and redirect to index
          setTimeout(() => {
            signupForm.reset();
            window.location.href = 'index.html';
          }, 1200);
        } catch (err) {
          console.error('app.js: error in signup handler', err);
        }
      });
    }

});