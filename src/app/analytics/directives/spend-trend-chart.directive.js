(function(){
'use strict';
angular.module('app.analytics').directive('spendTrendChart',['ChartConfigFactory',function(ChartConfigFactory){
return{
restrict:'E',
scope:{chartData:'='},
template:`
<div class="chart-container">
<canvas id="trendChart" class="chart chart-line" chart-data="chartData.data" chart-labels="chartData.labels" chart-series="chartData.series" chart-options="chartData.options"></canvas>
</div>
`
};
}]);
})();