const button = document.getElementById('colorButton');

button.addEventListener('click', () => {
    document.body.style.backgroundColor =
        document.body.style.backgroundColor === 'pink' ? 'lightblue' : 'pink';
});
