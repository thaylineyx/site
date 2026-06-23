const carousel = new bootstrap.Carousel('#myCarousel')

    fetch('siteiemacn.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        });


