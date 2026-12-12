(function(){
'use strict';
angular.module('creditCard.transactions').controller('TransactionController',['TransactionService','TransactionFilterService','$scope','$routeParams','$location',function(TransactionService,TransactionFilterService,$scope,$routeParams,$location){
const vm=this;
vm.loading=true;
vm.transactions=[];
vm.pagination={currentPage:1,pageSize:50,totalRecords:0,totalPages:0};
vm.filters={cardIds:[],dateRange:{},amountRange:{},categories:[],searchText:''};
vm.selectedTransaction=null;
vm.init=function(){
if($routeParams.transactionId){
loadTransactionDetail($routeParams.transactionId);
}else{
loadTransactions();
}
};
function loadTransactions(){
vm.loading=true;
TransactionService.getTransactions(vm.pagination.currentPage,vm.pagination.pageSize,vm.filters).then(function(response){
vm.transactions=response.transactions||response;
if(response.pagination){
vm.pagination=response.pagination;
}
vm.loading=false;
},function(error){
console.error('Error loading transactions:',error);
vm.loading=false;
});
}
function loadTransactionDetail(transactionId){
vm.loading=true;
TransactionService.getTransactionById(transactionId).then(function(transaction){
vm.selectedTransaction=transaction;
vm.loading=false;
},function(error){
console.error('Error loading transaction detail:',error);
vm.loading=false;
});
}
vm.applyFilters=function(){
vm.pagination.currentPage=1;
loadTransactions();
};
vm.changePage=function(page){
vm.pagination.currentPage=page;
loadTransactions();
};
vm.viewDetail=function(transactionId){
$location.path('/transactions/'+transactionId);
};
vm.backToList=function(){
$location.path('/transactions');
};
vm.init();
}]);
})();