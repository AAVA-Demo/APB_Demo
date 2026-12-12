(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',spendingChart);
spendingChart.$inject=[];
function spendingChart(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartTitle:'@'},template:'<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}"></canvas></div>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
setTimeout(function(){
ctx=document.getElementById(scope.canvasId);
if(ctx){
if(chart){
chart.destroy();
}
if(scope.chartType==='pie'){
renderPieChart(ctx,newData);
}else if(scope.chartType==='line'){
renderLineChart(ctx,newData);
}
}
},100);
}
});
function renderPieChart(ctx,data){
var labels=data.map(function(item){return item.category;});
var values=data.map(function(item){return item.totalSpent;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:true}});
}
function renderLineChart(ctx,data){
var labels=data.map(function(item){return item.month;});
var values=data.map(function(item){return item.totalSpent;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}};
}
})();