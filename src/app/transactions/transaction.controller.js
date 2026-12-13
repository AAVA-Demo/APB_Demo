(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionController',['TransactionService','$scope','$location',function(TransactionService,$scope,$location){
const vm=this;
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.currentPage=1;
vm.pageSize=20;
vm.hasMore=false;
vm.init=function(){
TransactionService.getTransactions(vm.currentPage,vm.pageSize).then(response=>{
vm.transactions=response.transactions;
vm.hasMore=response.hasMore;
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load transactions';
vm.loading=false;
$scope.$apply();
});
};
vm.selectTransaction=function(transactionId){
$location.path(`/transactions/${transactionId}`);
};
vm.loadMore=function(){
vm.currentPage++;
TransactionService.getTransactions(vm.currentPage,vm.pageSize).then(response=>{
vm.transactions=vm.transactions.concat(response.transactions);
vm.hasMore=response.hasMore;
$scope.$apply();
});
};
vm.init();
}]);
})();