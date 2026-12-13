(function(){
'use strict';
angular.module('transactionModule').controller('TransactionController',['TransactionService','TrendAnalysisService',function(TransactionService,TrendAnalysisService){
var vm=this;
vm.transactions=[];
vm.filteredTransactions=[];
vm.trends={};
vm.loading=true;
vm.filterCategory='';
vm.sortField='date';
vm.sortReverse=true;
vm.applyFilter=function(){
if(vm.filterCategory){
vm.filteredTransactions=vm.transactions.filter(function(t){return t.category===vm.filterCategory;});
}else{
vm.filteredTransactions=vm.transactions;
}
};
function init(){
TransactionService.fetchTransactions('user1',null).then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
vm.trends=TrendAnalysisService.computeTrends(transactions);
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load transactions';
});
}
init();
}]);
})();