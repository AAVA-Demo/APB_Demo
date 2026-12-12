(function(){
'use strict';
angular.module('transactionManagement').controller('TransactionController',TransactionController);
TransactionController.$inject=['TransactionService','$scope','$routeParams','$location'];
function TransactionController(TransactionService,$scope,$routeParams,$location){
const vm=this;
vm.transactions=[];
vm.totalCount=0;
vm.loading=true;
vm.error=null;
vm.filters={startDate:null,endDate:null,cardIds:[],merchantName:'',minAmount:null,maxAmount:null};
vm.pagination={currentPage:1,pageSize:50,totalItems:0};
vm.transactionDetail=null;
vm.applyFilters=applyFilters;
vm.clearFilters=clearFilters;
vm.viewDetail=viewDetail;
function loadTransactions(){
vm.loading=true;
TransactionService.getTransactions(vm.filters,vm.pagination).then(function(data){
vm.transactions=data.transactions;
vm.totalCount=data.totalCount;
vm.pagination.totalItems=data.totalCount;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}
function applyFilters(){
const searchParams={};
if(vm.filters.startDate)searchParams.startDate=vm.filters.startDate;
if(vm.filters.endDate)searchParams.endDate=vm.filters.endDate;
if(vm.filters.merchantName)searchParams.merchant=vm.filters.merchantName;
$location.search(searchParams);
loadTransactions();
}
function clearFilters(){
vm.filters={startDate:null,endDate:null,cardIds:[],merchantName:'',minAmount:null,maxAmount:null};
$location.search({});
loadTransactions();
}
function viewDetail(transactionId){
$location.path('/transactions/'+transactionId);
}
if($routeParams.transactionId){
TransactionService.getTransactionDetail($routeParams.transactionId).then(function(detail){
vm.transactionDetail=detail;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transaction detail';
vm.loading=false;
});
}else{
const searchParams=$location.search();
if(searchParams.startDate)vm.filters.startDate=searchParams.startDate;
if(searchParams.endDate)vm.filters.endDate=searchParams.endDate;
if(searchParams.merchant)vm.filters.merchantName=searchParams.merchant;
loadTransactions();
}
}
})();