const btn = document.querySelector('.content__control_type_btn');
const text = document.querySelector('.content__control_type_text');

const container = document.querySelector('.content__images');

text.addEventListener('click', () => {
    container.textContent = "";
});

let data;
fetch("https://jsonplaceholder.typicode.com/photos?_start=0&_limit=60")
    .then((res) => res.json())
    .then((res) => data = res)
    .catch((error) => container.innerHTML = error.massage);

btn.addEventListener('click', startLoadingImages);


function startLoadingImages() {
    let i = 0;
    const chunkSize = 50;

    function insertImagesChunk() {
        let end = Math.min(i + chunkSize, data.length);
        do {
            let elem = `<img src=${data[i]} alt="some image"></img>`;
            container.innerHTML += elem;
            i++;
        } while (i < end);

        if (i < data.length) {
            setTimeout(insertImagesChunk, 0);
        }
    }

    insertImagesChunk();
}