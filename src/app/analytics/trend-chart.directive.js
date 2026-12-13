(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>',
link:function(scope){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(t){return t.month;});
scope.chartSeries=['Monthly Spend'];
scope.chartData=[newData.map(function(t){return t.totalSpend;})];
scope.chartOptions={responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}};
}
});
}
};
}]);
})();