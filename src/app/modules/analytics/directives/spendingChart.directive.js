(function(){
'use strict';
angular.module('spendingAnalytics')
.directive('spendingChart',[function(){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'='
},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
if(chart){
chart.destroy();
}
setTimeout(function(){
ctx=document.getElementById(scope.chartId);
if(!ctx)return;
var labels=[];
var data=[];
if(scope.chartType==='pie'){
scope.chartData.forEach(function(item){
labels.push(item.category);
data.push(item.amount);
});
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}else if(scope.chartType==='line'){
scope.chartData.forEach(function(item){
labels.push(item.month);
data.push(item.totalSpend);
});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}else if(scope.chartType==='bar'){
scope.chartData.forEach(function(item){
labels.push(item.cardName);
data.push(item.totalSpend);
});
chart=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{label:'Card-wise Spend',data:data,backgroundColor:'#4BC0C0'}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
},100);
}
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();