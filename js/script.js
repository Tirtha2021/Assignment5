

// connet with main page
const second_button = document.getElementById('back-button');
if (second_button) {
    second_button.addEventListener('click', function () {
        window.location.href = 'index.html';
    });
}

// date change
const newDate = new Date();

const day = newDate.toLocaleDateString('en-US', { weekday: 'short' });

const date = newDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

document.getElementById('current-date').innerHTML =
    `
    <div class="text-lg font-semibold">${day}</div>
    <div class="text-xl">${date}</div>
  `;

// complete btn r h2 text

const task_Btn = document.getElementById("task");
const twenty_Btn = document.getElementById("twenty-3");

let count = 0;
const complete_Button = document.querySelectorAll('.complete-btn');
for (let i = 0; i < complete_Button.length; i++) {
    const update_btn = complete_Button[i];

    update_btn.addEventListener("click", function (event) {
        // alert r kaj 
        alert("Board Updated Successfully");
        update_btn.disabled = true;

        count++;
        if (count == complete_Button.length) {
            alert('Congrats!! You Have Completed all The Current Task');
        }

        // plus minus r kaj
        let minus_Task = parseInt(task_Btn.innerText);
        let plus_Task = parseInt(twenty_Btn.innerText);

        minus_Task--;
        plus_Task++;

        task_Btn.innerText = minus_Task;
        twenty_Btn.innerText = plus_Task;

        // time r kaj
        const now = new Date();
        const timeString = now.toLocaleTimeString(); 

        // msg show r kaj
        const h2_text = document.getElementById("title" + i);
        const showText = document.getElementById("show-text");
        const text = document.createElement('p');
        text.classList.add('bg-gray-200', 'm-4', 'p-4', 'rounded-lg', 'mt-4');
        text.innerHTML = `You have completed th task ${h2_text.innerText} at ${timeString}`;

        //text.innerText = h2_text.innerText;
        showText.appendChild(text);

        document.getElementById('remove-btn').addEventListener("click", function () {
            text.remove();
        })
    })
}


// color change
const button = document.getElementById("change-bg-btn");
const body = document.body;
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

button.addEventListener('click', function () {
    const randomColor = getRandomColor();
    body.style.backgroundColor = randomColor;
});







