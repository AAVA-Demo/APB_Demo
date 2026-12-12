(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['TransactionDataService','SpendingAnalyticsFactory',function(TransactionDataService,SpendingAnalyticsFactory){
var vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
function loadAnalytics(){
vm.loading=true;
vm.error=null;
TransactionDataService.getCategorizedTransactions(12).then(function(transactions){
vm.categorySpending=SpendingAnalyticsFactory.computeCategorySpending(transactions);
vm.monthlyTrends=SpendingAnalyticsFactory.computeMonthlyTrends(transactions);
vm.filteredTransactions=transactions;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();