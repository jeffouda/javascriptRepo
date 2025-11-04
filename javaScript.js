const decreaseCount = document.getElementById("decreaseCount");
const increaseCount = document.getElementById("increaseCount");
const resetCount = document.getElementById("resetCount");
const countLabel = document.getElementById("countLabel");
let count = 0;

decreaseCount.onclick = function () {
  count--;
  countLabel.textContent= count;
};

increaseCount.onclick=function(){
  count++
  countLabel.textContent=count
}

resetCount.onclick=function()
{
  count=0
  countLabel.textContent=count
}