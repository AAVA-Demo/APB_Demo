(function(){
'use strict';
angular.module('transactionManagement').controller('TransactionController',TransactionController);
TransactionController.$inject=['$scope','$timeout','TransactionDataService','CreditCardService','AuthService'];
function TransactionController($scope,$timeout,TransactionDataService,CreditCardService,AuthService){
const vm=this;
vm.transactions=[];
vm.pagination={currentPage:1,pageSize:20,totalRecords:0,totalPages:0};
vm.filters={cardId:null,startDate:null,endDate:null,category:null,minAmount:null,maxAmount:null,searchTerm:''};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.applyFilters=applyFilters;
vm.changePage=changePage;
vm.clearFilters=clearFilters;
let searchTimeout;
init();
function init(){
AuthService.validateSession().then(function(){
return CreditCardService.getCardMetadata();
}).then(function(cards){
vm.cards=cards;
return loadTransactions();
},function(error){
vm.error='Session expired. Please login again.';
vm.loading=false;
});
}
function loadTransactions(){
vm.loading=true;
vm.error=null;
TransactionDataService.fetchTransactions(vm.pagination,vm.filters).then(function(result){
vm.transactions=result.transactions;
vm.pagination.totalRecords=result.totalRecords;
vm.pagination.totalPages=result.totalPages;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
}
function applyFilters(){
vm.pagination.currentPage=1;
loadTransactions();
}
function changePage(page){
if(page>=1&&page<=vm.pagination.totalPages){
vm.pagination.currentPage=page;
loadTransactions();
}
}
function clearFilters(){
vm.filters={cardId:null,startDate:null,endDate:null,category:null,minAmount:null,maxAmount:null,searchTerm:''};
vm.pagination.currentPage=1;
loadTransactions();
}
$scope.$watch('vm.filters.searchTerm',function(newVal,oldVal){
if(newVal!==oldVal){
if(searchTimeout){
$timeout.cancel(searchTimeout);
}
searchTimeout=$timeout(function(){
applyFilters();
},300);
}
});
}
})();