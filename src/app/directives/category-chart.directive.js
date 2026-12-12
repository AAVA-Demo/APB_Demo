(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{restrict:'E',scope:{chartData:'='},template:'<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData.data" chart-labels="chartData.labels" chart-colors="chartData.colors" chart-options="options"></canvas>',link:function(scope){scope.options={responsive:true,maintainAspectRatio:false,legend:{display:true,position:'bottom'}};}};
}]);
})();