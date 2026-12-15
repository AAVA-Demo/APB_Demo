(function(){
'use strict';
angular.module('app.analytics').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{canvasId}}"></canvas>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
var ctx=document.getElementById(scope.canvasId);
if(ctx){
var chartType=scope.chartType||'line';
new Chart(ctx,{type:chartType,data:newData,options:{responsive:true,maintainAspectRatio:true,scales:chartType==='line'?{y:{beginAtZero:true}}:undefined}});
}
}
});
}};
}]);
})();