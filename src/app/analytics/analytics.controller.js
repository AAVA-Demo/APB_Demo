(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','TransactionService','CategoryService','AnalyticsProcessingService',function($scope,TransactionService,CategoryService,AnalyticsProcessingService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.selectedCategoryTransactions=[];
vm.init=function(){
var transactionsPromise=TransactionService.getTransactions();
var categoriesPromise=CategoryService.getCategories();
Promise.all([transactionsPromise,categoriesPromise]).then(function(results){
var transactions=results[0];
var categories=results[1];
vm.analyticsData=AnalyticsProcessingService.computeAnalytics(transactions,categories);
$scope.analyticsData=vm.analyticsData;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
vm.selectedCategoryTransactions=vm.analyticsData.transactions.filter(function(t){
return t.category===category;
});
$scope.selectedCategoryTransactions=vm.selectedCategoryTransactions;
};
vm.clearCategoryView=function(){
vm.selectedCategory=null;
vm.selectedCategoryTransactions=[];
};
vm.init();
}]);
})();