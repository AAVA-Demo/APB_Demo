(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('SpendingAnalyticsController',['$scope','$filter','TransactionDataService','AggregationFactory',function($scope,$filter,TransactionDataService,AggregationFactory){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
TransactionDataService.getTransactions(startDate,endDate).then(function(transactions){
return AggregationFactory.aggregateData(transactions);
}).then(function(aggregated){
vm.categoryData=aggregated.categorySpending;
vm.trendData=aggregated.monthlyTrends;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading spending analytics:',error);
vm.loading=false;
});
}]);
})();