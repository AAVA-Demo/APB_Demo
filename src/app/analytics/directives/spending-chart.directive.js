(function(){
'use strict';
angular.module('analytics.module').directive('spendingChart',[function(){
return {
restrict:'E',
scope:{
chartData:'=',
chartType:'@'
},
template:'<canvas id="spendingChartCanvas" width="400" height="400"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chartInstance=null;
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
function renderChart(){
if(chartInstance){
chartInstance.destroy();
}
if(!scope.chartData||scope.chartData.length===0){
return;
}
var labels=scope.chartData.map(function(d){return d.category;});
var data=scope.chartData.map(function(d){return d.totalSpend;});
var chartConfig={
type:scope.chartType||'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:colors,
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{display:true,position:'bottom'},
title:{display:true,text:'Category-wise Spending'}
}
};
chartInstance=new Chart(ctx,chartConfig);
}
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();