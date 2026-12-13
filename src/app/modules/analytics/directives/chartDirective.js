(function(){
'use strict';
angular.module('analytics').directive('analyticsChart',AnalyticsChartDirective);
function AnalyticsChartDirective(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartTitle:'@'},template:'<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.canvasId='chart_'+Math.random().toString(36).substr(2,9);
var canvas=null;
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
scope.renderChart(newData);
}
});
scope.$on('analyticsDataLoaded',function(event,data){
if(scope.chartData){
scope.renderChart(scope.chartData);
}
});
scope.renderChart=function(data){
setTimeout(function(){
canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
if(scope.chartType==='category-pie'){
var labels=data.map(function(item){return item.category;});
var values=data.map(function(item){return item.amount;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle}}});
}else if(scope.chartType==='monthly-line'){
var labels=data.map(function(item){return item.month;});
var values=data.map(function(item){return item.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}else if(scope.chartType==='card-bar'){
var labels=data.map(function(item){return item.cardName;});
var values=data.map(function(item){return item.totalSpend;});
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card-wise Spend',data:values,backgroundColor:'#4BC0C0'}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
},100);
};
}};
}
})();