const loading = document.querySelector('#loading');
window.addEventListener('load',() =>{loading.classList.add('loaded');});
console.log("loaded");

// ページ内にリンク作成(没案)
// const link = document.querySelector('#link');
// menu.insertAdjacentHTML('afterbegin',`<a href="${a}.html"></a>`);


// マップ生成(0:移動可能な場所,1:移動不可能な場所)
const dmap = document.querySelector('.map');
const map_ob = [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,0,1,0,0,4,1,0,0,0,0,0,0,5,1],
[1,0,1,0,1,1,1,0,0,0,0,0,0,0,1],
[1,0,1,0,0,0,0,0,0,0,0,1,1,1,1],
[1,0,0,0,0,0,0,0,1,0,0,1,0,2,1],
[1,0,0,1,1,1,0,0,1,0,0,1,0,0,1],
[1,0,0,0,0,0,0,3,1,0,0,0,0,0,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];
console.log("マップの配列の生成"+map_ob[0].length+"*"+map_ob.length);
const xlength = map_ob[0].length;
const ylength = map_ob.length;

dmap.textContent = "";
  dmap.insertAdjacentHTML('afterbegin',`<div id="map" style="grid-template-columns: repeat(${xlength+1},minmax(30px,30px));"></div>`);
const map = document.querySelector('#map');
for(let i=0;i<ylength;i++){
  for(let j=0;j<xlength;j++){
  const content = `<masu class="map${map_ob[i][j]}"></masu>`;
  map.insertAdjacentHTML('beforeend',content);}
  map.insertAdjacentHTML('beforeend',"<br>")
}
// マップ要素(イベント)
const make_link = document.querySelector('#make_link');
function eventmap(){
  const event_no = map_ob[testxy[1]/30+ylength-4][testxy[0]/30-1];
  if (event_no=== 2){
    alert("何かを発見した");
    alert("別のページに行くことが出来そうだ")
    make_link.textContent = "";
  make_link.insertAdjacentHTML('afterbegin',`<a href="room${event_no}.html">クリックして移動する</a>`);
  }
  else if (event_no === 3){
    alert("何かを発見した");
    alert("別のページに行くことが出来そうだ")
    make_link.textContent = "";
  make_link.insertAdjacentHTML('afterbegin',`<a href="room${event_no}.html">クリックして移動する</a>`);
  }
  else if (event_no === 4){
    alert("ここには何もなかった");
  }
  else if (event_no === 5){
    alert("正しい答えを入力するとクリアになるぞ!");
    make_link.insertAdjacentHTML('afterbegin',`<label>a+b=<input type="text" id="answer_clear"></label><button id="answer_button">解答</button>`);
    const answer_button = document.querySelector('#answer_button');
    
    // 答えの確認とクリア判定
    answer_button.addEventListener('click', () => {
const answer_clear = document.querySelector('#answer_clear').value;
  console.log(answer_clear)
  if (answer_clear == 8){
    alert("正解");
    alert("クリア!");
    console.log("true")
    make_link.insertAdjacentHTML('afterbegin',`<a href="index.html">クリアおめでとう!クリックしてスタート画面へ</a><br>`);
  }
  else{
    alert("外れ");
    console.log("false")
  }
});
  }
}


// 主人公の移動
const xy = {x : 60,
  y : 150-ylength*30};
const testxy = [xy.x,xy.y];
const move = document.querySelector('#move_main_object');
const move_up = document.querySelector('#move_main_ob_up');
const move_down = document.querySelector('#move_main_ob_down');
const move_right = document.querySelector('#move_main_ob_right');
const move_left = document.querySelector('#move_main_ob_left');
move.textContent = "";
  move.insertAdjacentHTML('afterbegin',`<img src="img/main_char.png" style="position: relative; top: ${xy.y}px; left: ${xy.x}px; height: 30px;  width: 30px;">`);
console.log("reset main object")
// 移動と当たり判定を定義した関数
function change_position () {
  make_link.textContent = "";
  if (map_ob[testxy[1]/30+ylength-4][testxy[0]/30-1] === 1){console.log("can not go there")
  }else{
  xy.x = testxy[0]
  xy.y = testxy[1];}
  testxy[0] = xy.x;
  testxy[1] = xy.y;
  move.textContent = "";
  move.insertAdjacentHTML('afterbegin',`<img src="img/main_char.png" style="position: relative; top: ${xy.y}px; left: ${xy.x}px; height: 30px;  width: 30px;">`);
  console.log("did");
  eventmap();};
// 上に動く
move_up.addEventListener('click', () => {
  testxy[1] = xy.y - 30;
  change_position();
});
// 下に動く
move_down.addEventListener('click', () => {
  testxy[1] = xy.y + 30;
  change_position();
});
// 右に動く
move_right.addEventListener('click', () => {
  testxy[0] = xy.x + 30;
  change_position();
});
// 左に動く
move_left.addEventListener('click', () => {
  testxy[0] = xy.x - 30;
  change_position();
});
