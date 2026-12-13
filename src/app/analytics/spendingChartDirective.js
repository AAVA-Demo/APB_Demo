(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="chart-{{$id}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
let chart=null;
function renderChart(){
if(!scope.chartData)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:scope.chartType||'bar',data:scope.chartData,options:{responsive:true,maintainAspectRatio:true}});
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();