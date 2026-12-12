(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartLabels:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chartInstance=null;
function renderChart(){
if(chartInstance){chartInstance.destroy();}
if(!scope.chartData||!scope.chartLabels){return;}
var config={type:scope.chartType||'bar',data:{labels:scope.chartLabels,datasets:[{label:'Amount ($)',data:scope.chartData,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'],borderWidth:1}]},options:{responsive:true,maintainAspectRatio:true,scales:{}}};
if(scope.chartType==='line'||scope.chartType==='bar'){config.options.scales={yAxes:[{ticks:{beginAtZero:true}}]};}
chartInstance=new Chart(ctx,config);}
scope.$watchGroup(['chartData','chartLabels'],function(){
renderChart();});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}});
}};
}]);
})();