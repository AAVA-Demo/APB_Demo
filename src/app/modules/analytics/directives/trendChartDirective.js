(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('trendChart',[function(){
return{
restrict:'E',
scope:{
data:'='
},
template:'<canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.monthlyTrends){
scope.chartLabels=newData.monthlyTrends.map(function(item){return item.month;});
scope.chartData=[newData.monthlyTrends.map(function(item){return item.total;})];
scope.chartSeries=['Monthly Spend'];
scope.chartOptions={responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}};
}
});
}
};
}]);
})();