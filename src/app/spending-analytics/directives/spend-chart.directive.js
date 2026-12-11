(function(){
'use strict';
angular.module('spendingAnalytics')
.directive('spendChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'=',chartType:'@',label:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
var chart=null;
function renderChart(){
if(!scope.data||scope.data.length===0)return;
$timeout(function(){
var ctx=document.getElementById(scope.chartId);
if(!ctx)return;
if(chart){
chart.destroy();
}
var chartConfig={};
if(scope.chartType==='line'){
chartConfig={
type:'line',
data:{
labels:scope.data.map(function(d){return d.month;}),
datasets:[{
label:scope.label||'Monthly Spend',
data:scope.data.map(function(d){return d.totalSpend;}),
borderColor:'rgb(75,192,192)',
backgroundColor:'rgba(75,192,192,0.2)',
fill:true
}]
},
options:{responsive:true,maintainAspectRatio:false}
};
}else if(scope.chartType==='pie'){
chartConfig={
type:'pie',
data:{
labels:scope.data.map(function(d){return d.category;}),
datasets:[{
data:scope.data.map(function(d){return d.amount;}),
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{responsive:true,maintainAspectRatio:false}
};
}else if(scope.chartType==='bar'){
chartConfig={
type:'bar',
data:{
labels:scope.data.map(function(d){return d.category;}),
datasets:[{
label:scope.label||'Category Spend',
data:scope.data.map(function(d){return d.amount;}),
backgroundColor:'rgba(54,162,235,0.6)',
borderColor:'rgba(54,162,235,1)',
borderWidth:1
}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
}
chart=new Chart(ctx,chartConfig);
},100);
}
scope.$watch('data',function(newVal,oldVal){
if(newVal!==oldVal){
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