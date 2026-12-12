(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',['$window',function($window){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}"></canvas>',
link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData&&newData.labels&&newData.data){
scope.labels=newData.labels;
scope.data=newData.data;
}
});
angular.element($window).bind('resize',function(){
scope.$apply();
});
}
};
}]);
})();