(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',['$timeout',spendingChart]);
function spendingChart($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
renderChart(newData);
},100);
}
});
function renderChart(data){
var canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chart)chart.destroy();
if(scope.chartType==='category'){
renderCategoryChart(ctx,data);
}else if(scope.chartType==='trend'){
renderTrendChart(ctx,data);
}
}
function renderCategoryChart(ctx,data){
if(!data.months||data.months.length===0)return;
var latestMonth=data.months[data.months.length-1];
var categories=Object.keys(latestMonth.categoryBreakdown);
var amounts=categories.map(function(cat){return latestMonth.categoryBreakdown[cat];});
chart=new Chart(ctx,{type:'pie',data:{labels:categories,datasets:[{data:amounts,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}
function renderTrendChart(ctx,data){
if(!data.months||data.months.length===0)return;
var labels=data.months.map(function(m){return m.month;});
var amounts=data.months.map(function(m){return m.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:amounts,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
scope.$on('$destroy',function(){
if(chart)chart.destroy();
});
}
};
}
})();