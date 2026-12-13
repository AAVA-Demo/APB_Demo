(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartLabels:'=',chartOptions:'=',onChartClick:'&'},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-click="handleClick"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.handleClick=function(points,evt){
if(scope.onChartClick && points.length>0){
scope.onChartClick({point:points[0],event:evt});
}
};
}
};
});
})();