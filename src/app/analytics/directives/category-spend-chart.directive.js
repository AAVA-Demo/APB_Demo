(function(){
'use strict';
angular.module('spendingAnalytics').directive('categorySpendChart',categorySpendChart);
function categorySpendChart(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categorySpendCanvas" width="400" height="300"></canvas>',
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
const labels=data.map(function(d){return d.category;});
const values=data.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Category Spend',
data:values,
backgroundColor:'rgba(153,102,255,0.6)',
borderColor:'rgba(153,102,255,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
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