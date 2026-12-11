(function(){
'use strict';
angular.module('spendingAnalytics').directive('chartDirective',['$timeout',function($timeout){
return{
restrict:'A',
scope:{chartData:'=',chartType:'@',chartOptions:'='},
link:function(scope,element){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var ctx=element[0].getContext('2d');
chart=new Chart(ctx,{type:scope.chartType||'bar',data:scope.chartData,options:scope.chartOptions||{}});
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