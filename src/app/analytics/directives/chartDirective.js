(function(){
'use strict';
angular.module('creditCardApp').directive('customChart',[function(){
return{
restrict:'E',
scope:{chartType:'@',chartData:'=',chartLabels:'=',chartOptions:'='},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
}
};
}]);
})();