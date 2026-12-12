(function(){
'use strict';
angular.module('analyticsModule')
.controller('AnalyticsController',['AggregationService','TransactionService','CategoryClassifier','$scope',function(AggregationService,TransactionService,CategoryClassifier,$scope){
const vm=this;
vm.categorySpends=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
function init(){
vm.loading=true;
const userId='user123';
TransactionService.getTransactions(userId,vm.dateRange).then(function(transactions){
const categorized=CategoryClassifier.classifyTransactions(transactions);
vm.categorySpends=AggregationService.aggregateByCategory(categorized);
vm.monthlyTrends=AggregationService.aggregateByMonth(categorized);
vm.loading=false;
$scope.$broadcast('renderCharts',{categorySpends:vm.categorySpends,monthlyTrends:vm.monthlyTrends});
}).catch(function(err){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
}
init();
}]);
})();