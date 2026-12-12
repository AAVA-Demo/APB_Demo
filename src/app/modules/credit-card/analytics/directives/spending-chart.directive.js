(function(){
'use strict';
angular.module('creditCard.analytics').directive('ccSpendingChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'=',chartType:'@'},template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chartInstance=null;
function renderChart(){
if(!scope.data||scope.data.length===0)return;
$timeout(function(){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chartInstance){chartInstance.destroy();}
var labels=scope.data.map(function(d){return d.category||d.month;});
var values=scope.data.map(function(d){return d.totalAmount||d.totalSpend;});
var config={type:scope.chartType||'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#C9CBCF','#8DD1E1','#D4A5A5']}]},options:{responsive:true,maintainAspectRatio:false}};
chartInstance=new Chart(ctx,config);
},100);}
scope.$watch('data',renderChart,true);
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}});
}};
}]);
})();