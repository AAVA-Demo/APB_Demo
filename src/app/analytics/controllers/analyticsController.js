(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','transactionDataService','transactionAggregationService',function($scope,transactionDataService,transactionAggregationService){
const vm=this;
vm.monthlyTrends=[];
vm.categorySpends=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
function init(){
transactionDataService.getTransactions().then(function(transactions){
const aggregated=transactionAggregationService.aggregateByMonthAndCategory(transactions);
vm.monthlyTrends=aggregated.monthlyTrends;
vm.categorySpends=aggregated.categorySpends;
vm.loading=false;
$scope.$broadcast('dataLoaded',{monthlyTrends:vm.monthlyTrends,categorySpends:vm.categorySpends});
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
init();
}]);
})();