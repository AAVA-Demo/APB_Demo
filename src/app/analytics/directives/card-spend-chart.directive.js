(function(){
'use strict';
angular.module('spendingAnalytics').directive('cardSpendChart',cardSpendChart);
function cardSpendChart(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="cardSpendCanvas" width="400" height="200"></canvas>',
link:function(scope,element){
let chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
renderChart(newData);
}
},true);
function renderChart(data){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=data.map(function(d){return d.cardLabel;});
const values=data.map(function(d){return d.totalSpend;});
const colors=['rgba(255,99,132,0.6)','rgba(54,162,235,0.6)','rgba(255,206,86,0.6)','rgba(75,192,192,0.6)'];
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:values,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}
})();