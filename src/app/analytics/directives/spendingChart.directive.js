(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}" chart-data="chartData.data" chart-labels="chartData.labels" chart-series="chartData.series" chart-colors="chartData.colors" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.chartOptions={responsive:true,maintainAspectRatio:true,legend:{display:true}};
}
};
}]);
})();