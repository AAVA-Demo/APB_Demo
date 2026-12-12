(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionAnalyticsController',['$scope','$filter','TransactionAnalyticsService',function($scope,$filter,TransactionAnalyticsService){
const vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
vm.loadTransactionAnalytics=function(){
vm.loading=true;
TransactionAnalyticsService.getTransactionAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.filteredTransactions=data.transactions;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transaction analytics.';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(!category){
vm.filteredTransactions=vm.analyticsData.transactions;
}else{
vm.filteredTransactions=$filter('filter')(vm.analyticsData.transactions,{category:category});
}
};
vm.loadTransactionAnalytics();
}]);
})();