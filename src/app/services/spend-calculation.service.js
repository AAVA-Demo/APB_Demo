(function(){
'use strict';
angular.module('creditCardApp')
.service('SpendCalculationService',['$http','$filter','TransactionDataService','$q',function($http,$filter,TransactionDataService,$q){
var self=this;
self.getCardSpend=function(cardId){
return TransactionDataService.getTransactions({cardId:cardId}).then(function(transactions){
var monthlySpend=0;
var yearlySpend=0;
var categoryBreakdown={};
var now=new Date();
var startOfMonth=new Date(now.getFullYear(),now.getMonth(),1);
var startOfYear=new Date(now.getFullYear(),0,1);
var lastTransactionDate=null;
transactions.forEach(function(t){
if(t.transactionDate>=startOfMonth){
monthlySpend+=t.amount;
}
if(t.transactionDate>=startOfYear){
yearlySpend+=t.amount;
}
if(!categoryBreakdown[t.category]){
categoryBreakdown[t.category]={category:t.category,amount:0};
}
categoryBreakdown[t.category].amount+=t.amount;
if(!lastTransactionDate||t.transactionDate>lastTransactionDate){
lastTransactionDate=t.transactionDate;
}
});
return{
cardId:cardId,
monthlySpend:monthlySpend,
yearlySpend:yearlySpend,
categoryBreakdown:Object.values(categoryBreakdown),
lastTransactionDate:lastTransactionDate
};
});
};
}]);
})();