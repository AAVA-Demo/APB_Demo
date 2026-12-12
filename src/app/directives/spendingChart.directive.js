(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartConfig:'=',chartId:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var ctx=document.getElementById(scope.chartId);
if(ctx&&scope.chartConfig){
chart=new Chart(ctx,{
type:scope.chartConfig.type,
data:scope.chartConfig.data,
options:scope.chartConfig.options
});
}
}
scope.$watch('chartConfig',function(newVal){
if(newVal){
renderChart();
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