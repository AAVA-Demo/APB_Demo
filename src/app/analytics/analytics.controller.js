(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','$filter','AnalyticsApiService','TransactionDataService',AnalyticsController]);
function AnalyticsController($scope,$filter,AnalyticsApiService,TransactionDataService){
var vm=this;
vm.spendingData=null;
vm.transactions=[];
vm.selectedCategory=null;
vm.dateRange={start:null,end:null};
vm.loading=true;
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.filterByCategory=filterByCategory;
vm.updateDateRange=updateDateRange;
activate();
function activate(){
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
vm.dateRange.start=startDate.toISOString().split('T')[0];
vm.dateRange.end=endDate.toISOString().split('T')[0];
loadSpendingData();
loadTransactions();
}
function loadSpendingData(){
AnalyticsApiService.getSpendingData(vm.dateRange.start,vm.dateRange.end).then(function(data){
vm.spendingData=data;
vm.loading=false;
});
}
function loadTransactions(){
TransactionDataService.getTransactions(vm.dateRange.start,vm.dateRange.end,vm.selectedCategory).then(function(transactions){
vm.transactions=transactions;
});
}
function filterByCategory(category){
vm.selectedCategory=category;
loadTransactions();
}
function updateDateRange(){
loadSpendingData();
loadTransactions();
}
}
})();