(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionListController',['$scope','$filter','TransactionService','CreditCardService',function($scope,$filter,TransactionService,CreditCardService){
var vm=this;
vm.transactions=[];
vm.pagination={currentPage:1,pageSize:20,totalRecords:0,totalPages:0};
vm.filterCriteria={cardId:null,category:null,dateFrom:null,dateTo:null,minAmount:null,maxAmount:null,searchTerm:null};
vm.loading=true;
vm.error=null;
function init(){
loadTransactions();
}
function loadTransactions(){
var filters={};
if(vm.filterCriteria.cardId)filters.cardId=vm.filterCriteria.cardId;
if(vm.filterCriteria.category)filters.category=vm.filterCriteria.category;
if(vm.filterCriteria.dateFrom)filters.dateFrom=$filter('date')(vm.filterCriteria.dateFrom,'yyyy-MM-dd');
if(vm.filterCriteria.dateTo)filters.dateTo=$filter('date')(vm.filterCriteria.dateTo,'yyyy-MM-dd');
if(vm.filterCriteria.minAmount)filters.minAmount=vm.filterCriteria.minAmount;
if(vm.filterCriteria.maxAmount)filters.maxAmount=vm.filterCriteria.maxAmount;
if(vm.filterCriteria.searchTerm)filters.searchTerm=vm.filterCriteria.searchTerm;
TransactionService.getTransactions(vm.pagination.currentPage,vm.pagination.pageSize,filters).then(function(response){
vm.transactions=response.transactions||response;
vm.pagination.totalRecords=response.totalRecords||vm.transactions.length;
vm.pagination.totalPages=Math.ceil(vm.pagination.totalRecords/vm.pagination.pageSize);
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}
vm.applyFilter=function(){
vm.pagination.currentPage=1;
loadTransactions();
};
vm.nextPage=function(){
if(vm.pagination.currentPage<vm.pagination.totalPages){
vm.pagination.currentPage++;
loadTransactions();
}
};
vm.prevPage=function(){
if(vm.pagination.currentPage>1){
vm.pagination.currentPage--;
loadTransactions();
}
};
init();
}]);
})();