(function(){
'use strict';
angular.module('transactionAnalytics').controller('AnalyticsController',['$scope','$filter','TransactionService','AnalyticsService',function($scope,$filter,TransactionService,AnalyticsService){
var vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.selectedCategory='All';
vm.loading=true;
vm.error=null;
vm.categories=['All','Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var today=new Date();
var twelveMonthsAgo=new Date();
twelveMonthsAgo.setMonth(today.getMonth()-12);
var dateRange={from:twelveMonthsAgo.toISOString().split('T')[0],to:today.toISOString().split('T')[0]};
TransactionService.getTransactions(dateRange).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=AnalyticsService.aggregateByCategory(transactions);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.getFilteredTransactions=function(){
return $filter('categoryFilter')(vm.transactions,vm.selectedCategory);
};
loadAnalytics();
}]);
})();