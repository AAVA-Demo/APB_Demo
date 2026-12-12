(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['AnalyticsEngine',function(AnalyticsEngine){
return{
restrict:'E',
scope:{transactions:'=',chartType:'@'},
template:'<canvas id="spendingChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.$watch('transactions',function(transactions){
if(transactions&&transactions.length>0){
var categoryData=AnalyticsEngine.computeCategorySpending(transactions);
scope.chartLabels=categoryData.map(function(c){return c.category;});
scope.chartData=categoryData.map(function(c){return c.totalAmount;});
scope.chartOptions={responsive:true,maintainAspectRatio:false};
}
});
}
};
}]);
})();