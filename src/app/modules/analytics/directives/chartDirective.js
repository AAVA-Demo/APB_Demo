(function(){
'use strict';
angular.module('analyticsModule').directive('chartCanvas',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartOptions:'='},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chartInstance=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
$timeout(function(){
var canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
var chartType=scope.chartType||'bar';
var chartOptions=scope.chartOptions||{};
chartInstance=new Chart(ctx,{
type:chartType,
data:newData,
options:chartOptions
});
},100);
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();