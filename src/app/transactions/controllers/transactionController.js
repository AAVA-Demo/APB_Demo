(function(){
'use strict';
angular.module('transactionsModule').controller('TransactionController',['$scope','$routeParams','transactionService',function($scope,$routeParams,transactionService){
const vm=this;
vm.transactions=[];
vm.transactionDetail=null;
vm.loading=true;
vm.error=null;
vm.currentPage=1;
vm.pageSize=20;
vm.totalCount=0;
vm.searchTerm='';
vm.filterCard='';
vm.filterCategory='';
vm.filterDateFrom='';
vm.filterDateTo='';
if($routeParams.id){
loadTransactionDetail($routeParams.id);
}else{
loadTransactions();
}
function loadTransactions(){
vm.loading=true;
transactionService.getTransactions(vm.currentPage,vm.pageSize).then(function(response){
vm.transactions=response.transactions;
vm.totalCount=response.totalCount;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}
function loadTransactionDetail(id){
vm.loading=true;
transactionService.getTransactionById(id).then(function(transaction){
vm.transactionDetail=transaction;
vm.loading=false;
},function(error){
vm.error='Transaction not found';
vm.loading=false;
});
}
vm.goToPage=function(page){
vm.currentPage=page;
loadTransactions();
};
vm.getTotalPages=function(){
return Math.ceil(vm.totalCount/vm.pageSize);
};
}]);
})();