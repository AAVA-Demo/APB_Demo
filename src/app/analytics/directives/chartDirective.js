(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$on('dataLoaded',function(event,data){
if(scope.chartType==='monthlyTrend'){
renderMonthlyTrendChart(data.monthlyTrends);
}else if(scope.chartType==='categorySpend'){
renderCategoryChart(data.categorySpends);
}
});
function renderMonthlyTrendChart(trends){
if(!trends||trends.length===0)return;
const labels=trends.map(function(t){return t.month;});
const data=trends.map(function(t){return t.totalSpend;});
const ctx=document.getElementById(scope.canvasId);
if(chartInstance)chartInstance.destroy();
chartInstance=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:data,borderColor:'#337ab7',backgroundColor:'rgba(51,122,183,0.1)',fill:true}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
function renderCategoryChart(categories){
if(!categories||categories.length===0)return;
const labels=categories.map(function(c){return c.category;});
const data=categories.map(function(c){return c.totalAmount;});
const ctx=document.getElementById(scope.canvasId);
if(chartInstance)chartInstance.destroy();
chartInstance=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{label:'Spending by Category',data:data,backgroundColor:'#5cb85c'}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
scope.$on('$destroy',function(){
if(chartInstance)chartInstance.destroy();
});
}
};
}]);
})();