(function(){
'use strict';
angular.module('transactionModule').service('TransactionFilterService',function(){
var vm=this;
vm.filterByDate=function(transactions,startDate,endDate){
if(!startDate&&!endDate)return transactions;
var start=startDate?new Date(startDate):null;
var end=endDate?new Date(endDate):null;
return transactions.filter(function(txn){
var txnDate=new Date(txn.transactionDate);
if(start&&txnDate<start)return false;
if(end&&txnDate>end)return false;
return true;
});
};
vm.filterByCategory=function(transactions,category){
if(!category)return transactions;
return transactions.filter(function(txn){
return txn.category===category;
});
};
vm.searchTransactions=function(transactions,searchTerm){
if(!searchTerm)return transactions;
var term=searchTerm.toLowerCase();
return transactions.filter(function(txn){
return(txn.merchant&&txn.merchant.toLowerCase().includes(term))||(txn.description&&txn.description.toLowerCase().includes(term));
});
};
});
})();