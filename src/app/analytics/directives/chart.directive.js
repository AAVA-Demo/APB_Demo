(function(){
'use strict';
angular.module('app.analytics').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<div><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
scope.renderChart(newData);
}
},true);
scope.renderChart=function(data){
var canvas=document.getElementById(scope.canvasId);
if(!canvas){
setTimeout(function(){scope.renderChart(data);},100);
return;
}
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
var chartConfig={
type:scope.chartType||'bar',
data:data,
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:scope.chartTitle||'Chart'},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
chart=new Chart(ctx,chartConfig);
};
}
};
}]);
})();