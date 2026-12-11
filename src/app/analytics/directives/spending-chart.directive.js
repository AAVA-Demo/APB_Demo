(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@',
chartLabels:'=',
chartTitle:'@'
},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
function renderChart(){
if(!scope.chartData||!scope.chartLabels)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
const config={
type:scope.chartType||'bar',
data:{
labels:scope.chartLabels,
datasets:[{
label:scope.chartTitle||'Spending',
data:scope.chartData,
backgroundColor:'rgba(54,162,235,0.6)',
borderColor:'rgba(54,162,235,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
scales:{
yAxes:[{ticks:{beginAtZero:true}}]
}
}
};
chartInstance=new Chart(ctx,config);
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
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