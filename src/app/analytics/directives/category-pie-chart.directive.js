(function(){
'use strict';
angular.module('app.analytics').directive('categoryPieChart',['ChartConfigFactory',function(ChartConfigFactory){
return{
restrict:'E',
scope:{chartData:'='},
template:`
<div class="chart-container">
<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData.data" chart-labels="chartData.labels" chart-options="chartData.options"></canvas>
</div>
`
};
}]);
})();