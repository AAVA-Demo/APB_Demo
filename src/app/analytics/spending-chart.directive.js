(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartLabels:'=',chartType:'@',chartColors:'=',chartOptions:'='},template:'<canvas class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-colors="chartColors" chart-options="chartOptions"></canvas>'};
}]);
})();