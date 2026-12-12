
// Display current year in footer

document.getElementById('year').textContent =
new Date().getFullYear();


// Menu category filter

document.querySelectorAll('.filter').forEach(btn => {

    btn.addEventListener('click', () => {

        // Remove active class from all buttons

        document.querySelectorAll('.filter').forEach(button => {
            button.classList.remove('active');
        });

        // Add active class to clicked button

        btn.classList.add('active');

        // Show selected menu category

        document.querySelectorAll('.menu-card').forEach(card => {

            card.style.display =
                btn.dataset.filter === 'all' ||
                card.dataset.cat === btn.dataset.filter
                ? ''
                : 'none';

        });

    });

});


// Close mobile navigation after clicking a link

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', () => {

        document.querySelector('nav').classList.remove('open');

    });

});
