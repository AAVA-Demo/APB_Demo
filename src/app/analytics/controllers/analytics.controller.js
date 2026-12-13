(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','$filter','CategorySpendingService','TransactionService',function($scope,$filter,CategorySpendingService,TransactionService){
var vm=this;
vm.categoryData=null;
vm.transactions=[];
vm.filteredTransactions=[];
vm.selectedCategory='';
vm.loading=true;
vm.error=null;
CategorySpendingService.getCategorySpending().then(function(categoryData){
vm.categoryData=categoryData;
return TransactionService.getTransactions();
}).then(function(transactionData){
vm.transactions=transactionData;
vm.filteredTransactions=transactionData;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=$filter('categoryFilter')(vm.transactions,category);
}else{
vm.filteredTransactions=vm.transactions;
}
};
}]);
})();