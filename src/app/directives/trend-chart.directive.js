(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{restrict:'E',scope:{chartData:'='},template:'<canvas id="trendChart" class="chart chart-line" chart-data="[chartData.data]" chart-labels="chartData.labels" chart-series="[\'Monthly Spend\']" chart-options="options"></canvas>',link:function(scope){scope.options={responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return \'$\'+value;}}}]},legend:{display:true}};}};
}]);
})();