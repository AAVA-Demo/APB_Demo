(function(){
'use strict';
angular.module('spendingInsights').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartType:'=',chartData:'='},template:'<canvas id="{{canvasId}}" width="400" height="300"></canvas>',link:function(scope,element){
scope.canvasId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
var ctx=document.getElementById(scope.canvasId);
if(ctx){
var chartConfig={type:scope.chartType,data:newData,options:{responsive:true,maintainAspectRatio:true}};
if(scope.chartType==='line'){chartConfig.options.scales={yAxes:[{ticks:{beginAtZero:true}}]};}
new Chart(ctx.getContext('2d'),chartConfig);
}
}
});
}};
}]);
})();