(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','$filter','$location','AnalyticsProcessingService','TransactionDataService','CATEGORY_CONSTANTS',function($scope,$filter,$location,AnalyticsProcessingService,TransactionDataService,CATEGORY_CONSTANTS){
const vm=this;
vm.categorySpending=[];
vm.transactions=[];
vm.filteredTransactions=[];
vm.isLoading=false;
vm.error=null;
vm.filterObj={selectedCategories:[],dateRange:{startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()},cardId:null};
vm.categories=CATEGORY_CONSTANTS;
vm.selectedCategory=null;
vm.loadAnalytics=function(){
vm.isLoading=true;
vm.error=null;
TransactionDataService.getTransactions(vm.filterObj.dateRange).then(function(transactions){
vm.transactions=transactions;
vm.categorySpending=AnalyticsProcessingService.aggregateByCategory(transactions);
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
};
vm.applyFilter=function(){
vm.categorySpending=AnalyticsProcessingService.filterAndAggregate(vm.transactions,vm.filterObj);
};
vm.showTransactionsByCategory=function(category){
vm.selectedCategory=category;
vm.filteredTransactions=AnalyticsProcessingService.getTransactionsByCategory(vm.transactions,category);
$location.path('/analytics/transactions');
};
vm.clearFilter=function(){
vm.filterObj={selectedCategories:[],dateRange:{startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()},cardId:null};
vm.applyFilter();
};
vm.init=function(){
vm.loadAnalytics();
};
vm.init();
}]);
})();