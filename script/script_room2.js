const loading = document.querySelector('#loading');
window.addEventListener('load',() =>{loading.classList.add('loaded');});
console.log("loaded");

// room2
const room2_answer = document.querySelector('#room2_answer');
room2_answer.addEventListener('click', () => {
const answer_x = document.querySelector('#answer_x').value;
const answer_y = document.querySelector('#answer_y').value;
  console.log(answer_x)
  console.log(answer_y)
  if (answer_x == 2 && answer_y == 3){
    alert("正解");
    alert("クリアのためのヒントa=5");
    console.log("true")
  }
  else{
    alert("外れ");
    console.log("false")
  }
});