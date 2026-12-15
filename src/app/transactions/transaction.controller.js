(function(){
'use strict';
angular.module('creditCardApp')
.controller('TransactionController',['TransactionService','$scope','$filter',function(TransactionService,$scope,$filter){
var vm=this;
vm.transactions=[];
vm.pagination={};
vm.filters={
startDate:null,
endDate:null,
category:'',
merchant:'',
cardId:'',
pageNumber:1,
pageSize:20
};
vm.loading=true;
vm.error=null;
vm.searchTerm='';
vm.init=function(){
vm.loadTransactions();
};
vm.loadTransactions=function(){
vm.loading=true;
TransactionService.loadTransactions(vm.filters).then(function(data){
vm.transactions=data.transactions;
vm.pagination=data.pagination;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
};
vm.applyDateFilter=function(){
if(vm.dateRange==='last30'){
vm.filters.startDate=new Date();
vm.filters.startDate.setDate(vm.filters.startDate.getDate()-30);
vm.filters.endDate=new Date();
}else if(vm.dateRange==='last60'){
vm.filters.startDate=new Date();
vm.filters.startDate.setDate(vm.filters.startDate.getDate()-60);
vm.filters.endDate=new Date();
}else if(vm.dateRange==='last90'){
vm.filters.startDate=new Date();
vm.filters.startDate.setDate(vm.filters.startDate.getDate()-90);
vm.filters.endDate=new Date();
}
vm.filters.pageNumber=1;
vm.loadTransactions();
};
vm.applyFilters=function(){
vm.filters.pageNumber=1;
vm.loadTransactions();
};
vm.resetFilters=function(){
vm.filters={
startDate:null,
endDate:null,
category:'',
merchant:'',
cardId:'',
pageNumber:1,
pageSize:20
};
vm.dateRange='';
vm.searchTerm='';
vm.loadTransactions();
};
vm.changePage=function(page){
if(page>=1&&page<=vm.pagination.totalPages){
vm.filters.pageNumber=page;
vm.loadTransactions();
}
};
vm.getFilteredTransactions=function(){
if(!vm.searchTerm)return vm.transactions;
return $filter('transactionFilter')(vm.transactions,vm.searchTerm);
};
vm.init();
}]);
})();