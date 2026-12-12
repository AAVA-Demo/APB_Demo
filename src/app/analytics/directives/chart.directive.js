(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',['ChartConfigFactory','$timeout',function(ChartConfigFactory,$timeout){
return{
restrict:'E',
scope:{chartType:'@',chartData:'='},
template:'<div class="chart-container"><canvas id="{{canvasId}}" width="400" height="300"></canvas></div>',
link:function(scope,element){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
function renderChart(){
if(!scope.chartData){return;}
var canvas=document.getElementById(scope.canvasId);
if(!canvas){return;}
var ctx=canvas.getContext('2d');
if(chart){chart.destroy();}
if(scope.chartType==='pie'){
var labels=scope.chartData.map(function(item){return item.category;});
var data=scope.chartData.map(function(item){return item.totalAmount;});
var config=ChartConfigFactory.getPieConfig(labels,data);
chart=new Chart(ctx,config);
}else if(scope.chartType==='line'){
var labels=scope.chartData.map(function(item){return item.month;});
var data=scope.chartData.map(function(item){return item.totalSpend;});
var config=ChartConfigFactory.getLineConfig(labels,data);
chart=new Chart(ctx,config);
}
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();