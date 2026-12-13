(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@',
chartTitle:'@'
},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
renderChart(newData);
},100);
}
},true);
function renderChart(data){
var canvas=document.getElementById(scope.chartId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
var labels=data.map(function(d){return d.category||d.month;});
var values=data.map(function(d){return d.totalSpend||0;});
var config={
type:scope.chartType||'pie',
data:{
labels:labels,
datasets:[{
label:scope.chartTitle||'Spending',
data:values,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
plugins:{
title:{display:true,text:scope.chartTitle||'Spending Chart'}
}
}
};
chart=new Chart(ctx,config);
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();