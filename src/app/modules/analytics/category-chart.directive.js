(function(){
'use strict';
angular.module('app.analytics').directive('categoryChart',categoryChart);
categoryChart.$inject=[];
function categoryChart(){
return{restrict:'E',scope:{chartConfig:'=',chartType:'@'},template:'<div class="chart-container"><canvas ng-if="chartType===\'pie\'" class="chart chart-pie" chart-data="chartConfig.pieChart.data" chart-labels="chartConfig.pieChart.labels" chart-options="chartConfig.pieChart.options" chart-colors="chartConfig.pieChart.colors"></canvas><canvas ng-if="chartType===\'bar\'" class="chart chart-bar" chart-data="chartConfig.barChart.data" chart-labels="chartConfig.barChart.labels" chart-series="chartConfig.barChart.series" chart-options="chartConfig.barChart.options" chart-colors="chartConfig.barChart.colors"></canvas></div>'};
}
})();