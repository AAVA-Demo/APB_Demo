(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartLabels:'=',chartOptions:'='},template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
function renderChart(){
if(chart){
chart.destroy();
}
var config={type:scope.chartType||'line',data:{labels:scope.chartLabels||[],datasets:[{data:scope.chartData||[],backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'],borderColor:'#36A2EB',borderWidth:2,fill:false}]},options:angular.extend({responsive:true,maintainAspectRatio:false},scope.chartOptions||{})};
chart=new Chart(ctx,config);
}
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
});
})();