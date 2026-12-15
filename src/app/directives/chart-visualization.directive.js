(function(){
'use strict';
angular.module('creditCardApp').directive('chartVisualization',['$timeout',function($timeout){
return {
restrict:'E',
scope:{
chartType:'@',
chartData:'=',
chartLabels:'@',
chartValues:'@'
},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
function renderChart(){
if(!scope.chartData||!scope.chartData.length)return;
var labels=scope.chartData.map(function(item){return item[scope.chartLabels];});
var values=scope.chartData.map(function(item){return item[scope.chartValues];});
var config={
type:scope.chartType||'bar',
data:{
labels:labels,
datasets:[{
label:'Amount',
data:values,
backgroundColor:scope.chartType==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'rgba(54,162,235,0.6)',
borderColor:scope.chartType==='pie'?'#fff':'rgba(54,162,235,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
legend:{display:scope.chartType==='pie'},
scales:scope.chartType!=='pie'?{yAxes:[{ticks:{beginAtZero:true}}]}:{}
}
};
if(chart){
chart.destroy();
}
chart=new Chart(ctx,config);
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();