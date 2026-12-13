(function(){
'use strict';
angular.module('transaction').controller('TransactionController',['$scope','$routeParams','$location','transactionService','authFactory',TransactionController]);
function TransactionController($scope,$routeParams,$location,transactionService,authFactory){
var vm=this;
vm.transactions=[];
vm.selectedTransaction=null;
vm.loading=true;
vm.error=null;
vm.filters={cardId:'',category:'',startDate:null,endDate:null,minAmount:null,maxAmount:null};
vm.pagination={pageNumber:1,pageSize:20,totalCount:0};
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.init=function(){
if(!authFactory.isAuthenticated()){
vm.error='Please log in to view transactions';
vm.loading=false;
return;
}
if($routeParams.transactionId){
vm.loadTransactionDetail($routeParams.transactionId);
}else{
vm.loadTransactions();
}
};
vm.loadTransactions=function(){
vm.loading=true;
vm.error=null;
transactionService.getTransactions(vm.filters,vm.pagination.pageNumber,vm.pagination.pageSize).then(function(response){
vm.transactions=response.transactions;
vm.pagination.totalCount=response.totalCount;
vm.pagination.pageNumber=response.pageNumber;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load transactions: '+(err.message||'Unknown error');
vm.loading=false;
});
};
vm.loadTransactionDetail=function(transactionId){
vm.loading=true;
vm.error=null;
transactionService.getTransactionById(transactionId).then(function(transaction){
vm.selectedTransaction=transaction;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load transaction details: '+(err.message||'Unknown error');
vm.loading=false;
});
};
vm.applyFilters=function(){
vm.pagination.pageNumber=1;
vm.loadTransactions();
};
vm.clearFilters=function(){
vm.filters={cardId:'',category:'',startDate:null,endDate:null,minAmount:null,maxAmount:null};
vm.loadTransactions();
};
vm.viewDetail=function(transactionId){
$location.path('/transactions/'+transactionId);
};
vm.backToList=function(){
$location.path('/transactions');
};
vm.nextPage=function(){
if(vm.pagination.pageNumber*vm.pagination.pageSize<vm.pagination.totalCount){
vm.pagination.pageNumber++;
vm.loadTransactions();
}
};
vm.prevPage=function(){
if(vm.pagination.pageNumber>1){
vm.pagination.pageNumber--;
vm.loadTransactions();
}
};
vm.init();
}
})();