(function(){
'use strict';
angular.module('transaction.analytics').controller('TransactionAnalyticsController',['$scope','$filter','TransactionProcessingService','CategoryClassificationService','AnalyticsEngineService',function($scope,$filter,TransactionProcessingService,CategoryClassificationService,AnalyticsEngineService){
const vm=this;
vm.transactions=[];
vm.analyticsData={totalSpend:0,categoryBreakdown:[],monthlyTrend:[],topCategory:'',transactionCount:0};
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
function loadTransactions(){
const mockUserId='user123';
const dateRange='2024-01-01,2024-12-31';
TransactionProcessingService.getTransactions(mockUserId,dateRange).then(function(transactions){
const classified=CategoryClassificationService.classifyTransactions(transactions);
vm.transactions=classified;
vm.filteredTransactions=classified;
vm.analyticsData=AnalyticsEngineService.aggregateByCategory(classified);
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load transaction data';
vm.loading=false;
$scope.$apply();
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=$filter('filter')(vm.transactions,{category:category});
}else{
vm.filteredTransactions=vm.transactions;
}
};
vm.onChartClick=function(category){
vm.filterByCategory(category);
};
loadTransactions();
}]);
})();