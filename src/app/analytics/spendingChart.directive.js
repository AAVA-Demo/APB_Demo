(function(){
'use strict';
angular.module('creditCardAnalytics').directive('spendingChart',spendingChart);
function spendingChart(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('chartData',function(newData){
if(newData && newData.length>0){
setTimeout(function(){
ctx=document.getElementById(scope.canvasId);
if(ctx){
if(chart){
chart.destroy();
}
var labels,data;
if(scope.chartType==='pie'){
labels=newData.map(function(d){return d.category;});
data=newData.map(function(d){return d.totalAmount;});
}else{
labels=newData.map(function(d){return d.month;});
data=newData.map(function(d){return d.totalSpend;});
}
chart=new Chart(ctx,{type:scope.chartType==='pie'?'pie':'bar',data:{labels:labels,datasets:[{label:scope.chartType==='pie'?'Spending by Category':'Monthly Spend',data:data,backgroundColor:scope.chartType==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'#36A2EB'}]},options:{responsive:true,maintainAspectRatio:false}});
}
},100);
}
},true);
}};
}
})();