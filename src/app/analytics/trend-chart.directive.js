(function(){
'use strict';
angular.module('spendingAnalytics').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas></div>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length){
scope.chartLabels=newData.map(d=>d.month);
scope.chartData=[newData.map(d=>d.totalSpend)];
scope.chartSeries=['Monthly Spend'];
scope.chartOptions={responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]},legend:{display:true}};
}
},true);
}
};
}]);
})();