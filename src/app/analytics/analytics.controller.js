(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','$filter','AnalyticsService','TransactionDataFactory','CategoryService',function($scope,$filter,AnalyticsService,TransactionDataFactory,CategoryService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.transactions=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
vm.categories=CategoryService.getCategories();
function loadAnalytics(){
vm.loading=true;
vm.error=null;
TransactionDataFactory.getTransactions(12).then(function(transactions){
vm.transactions=transactions;
return AnalyticsService.calculateCategoryWiseSpending(transactions);
}).then(function(categoryData){
vm.categoryData=categoryData;
return AnalyticsService.calculateMonthlyTrends(vm.transactions);
}).then(function(trendData){
vm.trendData=trendData;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics error:',error);
$scope.$apply();
});
}
loadAnalytics();
vm.onCategorySelected=function(category){
vm.selectedCategory=category;
$scope.$apply();
};
}]);
})();