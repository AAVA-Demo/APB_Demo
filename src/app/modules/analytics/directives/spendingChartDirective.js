(function(){
'use strict';
angular.module('creditCardAnalyticsModule').directive('spendingChart',['ChartFactory','$timeout',function(ChartFactory,$timeout){
return{restrict:'E',scope:{data:'=',chartType:'@'},template:'<div class="chart-container"><canvas id="{{canvasId}}" width="400" height="300"></canvas></div>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$on('analyticsDataLoaded',function(event,data){
$timeout(function(){
if(chart){chart.destroy();}
if(scope.chartType==='category'){
chart=ChartFactory.createCategoryChart(scope.canvasId,data.categorySpending);
}else if(scope.chartType==='trend'){
chart=ChartFactory.createTrendChart(scope.canvasId,data.monthlyTrends);
}
},100);
});
scope.$watch('data',function(newData){
if(newData){
$timeout(function(){
if(chart){chart.destroy();}
if(scope.chartType==='category'){
chart=ChartFactory.createCategoryChart(scope.canvasId,newData.categorySpending);
}else if(scope.chartType==='trend'){
chart=ChartFactory.createTrendChart(scope.canvasId,newData.monthlyTrends);
}
},100);
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();