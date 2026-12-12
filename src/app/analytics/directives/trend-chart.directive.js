(function(){
'use strict';
angular.module('analyticsModule').directive('trendChartDirective',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>',link:function(scope){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(m){return m.month;});
scope.chartData=[newData.map(function(m){return m.totalSpend;})];
scope.chartSeries=['Monthly Spend'];
scope.chartOptions={responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}};
}
});
}};
}]);
})();