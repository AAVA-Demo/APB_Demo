(function(){
'use strict';
angular.module('creditCard.analytics').controller('SpendingAnalyticsController',['TransactionDataService','AnalyticsEngine','$scope',function(TransactionDataService,AnalyticsEngine,$scope){
const vm=this;
vm.analytics=null;
vm.transactions=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.loading=true;
function init(){
TransactionDataService.getTransactions('user123','12months').then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
vm.analytics=AnalyticsEngine.calculateTrends(transactions);
vm.loading=false;
$scope.$apply();
});
}
vm.applyFilter=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=vm.transactions.filter(function(txn){return txn.category===category;});
}else{
vm.filteredTransactions=vm.transactions;
}
vm.analytics=AnalyticsEngine.recalculate(vm.filteredTransactions);
};
vm.clearFilter=function(){
vm.applyFilter(null);
};
init();
}]);
angular.module('creditCard.analytics',[]);
})();