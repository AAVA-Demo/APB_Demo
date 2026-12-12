(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',spendingChart);
spendingChart.$inject=['$window'];
function spendingChart($window){
return{
restrict:'E',
scope:{data:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
var chartInstance=null;
scope.$watch('data',function(newData){
if(newData&&newData.categoryBreakdown){
var ctx=document.getElementById(scope.chartId);
if(ctx){
if(chartInstance){
chartInstance.destroy();
}
var labels=newData.categoryBreakdown.map(function(item){return item.category;});
var values=newData.categoryBreakdown.map(function(item){return item.totalSpend;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{
type:scope.chartType||'bar',
data:{
labels:labels,
datasets:[{
label:'Spending Amount ($)',
data:values,
backgroundColor:colors,
borderColor:colors,
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
plugins:{
legend:{display:scope.chartType==='pie'||scope.chartType==='doughnut'},
title:{display:true,text:'Category-wise Spending'}
},
scales:scope.chartType==='bar'||scope.chartType==='line'?{y:{beginAtZero:true}}:undefined
}
});
}
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}
})();