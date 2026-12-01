

// task-1
let user_age = document.querySelector('.input_1')
let age_form = document.querySelector('.foam')
let days_show = document.querySelector('.result')

age_form.addEventListener('submit', (e) => {
       e.preventDefault();
       if (user_age.value <= 0) {
              days_show.textContent = "Enter correct age"
       }
       else {
              let days = user_age.value * 365;
              days_show.textContent = days
       }
       age_form.reset();
})



// Task-2
/* HOURS TO SECOND */
let hrs_form = document.querySelector('.hours-form')
let hrs = document.querySelector('.hours-input')
let sec_show = document.querySelector('.hours-result')
hrs_form.addEventListener('submit', (e) => {
       e.preventDefault();

       if (hrs.value <= 0) {
              sec_show.textContent = "please enter the correct value";
              sec_show.style.color = "Green";
       }
       else {
              let to_sec = hrs.value * 3600;
              sec_show.textContent = to_sec;
       }
       hrs_form.reset()
})


// task-3 ---------- Scenario A: array ----------
const a_form = document.querySelector('.array-form');
const a_values = document.querySelector('.array-values');
const a_input = document.querySelector('.array-input');
const a_show = document.querySelector('.array-result');

a_values.value = localStorage.getItem('a_values') || '';
a_input.value = localStorage.getItem('a_target') || '';

a_values.addEventListener('input', () => localStorage.setItem('a_values', a_values.value));
a_input.addEventListener('input', () => localStorage.setItem('a_target', a_input.value));

a_form.addEventListener('submit', (e) => {
       e.preventDefault();

       const arr = a_values.value.split(',').map(Number);   // "10, 2, 4" -> [10, 2, 4]
       const i = arr.indexOf(Number(a_input.value));        // target ki position

       if (i === -1) a_show.textContent = "not in array";
       else if (i === arr.length - 1) a_show.textContent = "no next number";
       else a_show.textContent = arr[i + 1];
});


// task-3  ---------- Scenario B: single value ----------
let n_form = document.querySelector('.number-form');
let n_input = document.querySelector('.number-input');
let n_show = document.querySelector('.number-result');

n_form.addEventListener('submit', (e) => {
       e.preventDefault();

       let n = Number(n_input.value);

       if (n_input.value === "" || n <= 0) {
              n_show.textContent = "enter positive num";
       }
       else if (Number.isInteger(n)) {
              n_show.textContent = n + 1;                // 12 -> 13
       }
       else {
              n_show.textContent = (n + 0.1).toFixed(1); // 12.3 -> 12.4
       }
});


// task-4
let name_form = document.querySelector('.string-form')
let name_inp = document.querySelector('.string-input')
let name_show = document.querySelector('.string-result')

name_inp.addEventListener('input', () => {
       name_inp.value = name_inp.value.replace(/[^\p{L}\s]/gu, '')
})

name_form.addEventListener("submit", (e) => {
       e.preventDefault();
       let text = name_inp.value.trim();

       if (text === "" || !/^[\p{L}\s]+$/u.test(text)) {
              name_show.textContent = "Enter letters only"
              name_show.style.color = "red"
              return
       }

       let parts = text.split(/\s+/)
       let new_name = parts.map(word =>
              word.charAt(0).toUpperCase() + word.slice(1)
       ).join(" ")
       name_show.textContent = new_name
       name_show.style.color = "green"

       name_form.reset()
})


// task-5
let bmi_frm = document.querySelector('.bmi-form')
let h_inp = document.querySelector('.height-input')
let w_inp = document.querySelector('.weight-input')
let bmi_show = document.querySelector('.bmi-result')


bmi_frm.addEventListener('submit', (e) => {
       e.preventDefault();
       let h_cm = h_inp.value;
       let w_kg = w_inp.value;
       let h_m = h_cm / 100;
       let answer = (w_kg / (h_m * h_m)).toFixed(1);
       bmi_show.textContent = answer
       bmi_show.style.color = "green"
})



// task-6
let arr_show = document.querySelector('.arr');
let first_show = document.querySelector('.first');
let last_show = document.querySelector('.last');
let gen_btn = document.querySelector('.generate-btn');

function generate_array() {
       let nums = [];
       for (let i = 0; i <= 5; i++) {
              nums.push(Math.floor(Math.random() * 100));
       }

       arr_show.textContent = `the random array [ ${nums} ]`;
       first_show.textContent = `FIRST VALUE:: ${nums[0]}`;
       last_show.textContent = `LAST VALUE:: ${nums[nums.length - 1]}`;
}

generate_array();                                  //  when the page loads
gen_btn.addEventListener('click', generate_array); // runs again on every click



// task-7
let n1 = document.querySelector('.nan-01');
let n2 = document.querySelector('.nan-02');
let n3 = document.querySelector('.nan-03');
let clr = document.querySelector('.clear');

function do_sum() {
       let sum = parseFloat(n1.value) + parseFloat(n2.value);
       n3.value = sum.toFixed(1);
}

n1.addEventListener('input', do_sum)
n2.addEventListener('input', do_sum)

// Clear all three boxes
clr.addEventListener("click", function () {
       n1.value = "";
       n2.value = "";
       n3.value = "";
})






// Theme: 
let lamp = document.querySelector('#lamp');
let lamp_cord = document.querySelector('#lamp-cord');
let lamp_line = document.querySelector('#lamp-line');
let lamp_bead = document.querySelector('#lamp-bead');
let lamp_hint = document.querySelector('#lamp-hint');

let cord_base = 40;
let pull_limit = 50;
let pull_trigger = 24;
let switched = false;
let start_y = null;

// Switch theme and remember it
function switch_theme() {
       let is_dark = document.documentElement.classList.toggle('dark');
       localStorage.setItem('jslab-theme', is_dark ? 'dark' : 'light');
       swing_lamp();
}

// Small swing of the whole lamp after a pull
function swing_lamp() {
       lamp.style.transition = 'transform 0.25s ease-out';
       lamp.style.transform = 'rotate(5deg)';
       setTimeout(() => { lamp.style.transform = 'rotate(-3deg)' }, 250);
       setTimeout(() => { lamp.style.transform = 'rotate(0deg)' }, 500);
}

function set_pull(px) {
       lamp_line.style.height = (cord_base + px) + 'px';
}

// Cord springs back to its resting length
function release_cord() {
       switched = false;
       lamp_line.style.transition = 'height 0.4s cubic-bezier(.34,1.56,.64,1)';
       set_pull(0);
}

// Grab the cord: mouse button must be held down
lamp_cord.addEventListener('pointerdown', (e) => {
       start_y = e.clientY;
       lamp_cord.setPointerCapture(e.pointerId);
       lamp_line.style.transition = 'none';
       lamp_bead.classList.remove('animate-bounce');
       lamp_hint.style.opacity = '0';
})

// Cord follows the mouse downward only while it is held
lamp_cord.addEventListener('pointermove', (e) => {
       if (start_y === null) return;
       let pull = Math.min(Math.max(e.clientY - start_y, 0), pull_limit);
       set_pull(pull);
       if (pull >= pull_trigger && !switched) {
              switched = true;
              switch_theme();
       }
})

// Let go: cord springs back
function drop_cord() {
       start_y = null;
       release_cord();
}
lamp_cord.addEventListener('pointerup', drop_cord)
lamp_cord.addEventListener('pointercancel', drop_cord)

// Keyboard: Enter or Space also pulls the cord
lamp_cord.addEventListener('keydown', (e) => {
       if (e.key !== 'Enter' && e.key !== ' ') return;
       e.preventDefault();
       lamp_line.style.transition = 'height 0.15s';
       set_pull(pull_trigger);
       setTimeout(() => { switch_theme(); release_cord(); }, 150);
})


// Scroll animation: reveal each task card when it enters the screen
let cards = document.querySelectorAll('.reveal');

let observer = new IntersectionObserver((entries) => {
       entries.forEach((entry) => {
              if (entry.isIntersecting) {
                     entry.target.classList.remove('opacity-0', 'translate-y-8');
                     observer.unobserve(entry.target);
              }
       })
}, { threshold: 0.15 })

cards.forEach((card) => observer.observe(card))