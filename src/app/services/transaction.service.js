(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var mockTransactions=[];
for(var i=0;i<120;i++){
var monthOffset=Math.floor(i/10);
var date=new Date();date.setMonth(date.getMonth()-monthOffset);
mockTransactions.push({transactionId:'txn'+(i+1),cardId:''+(Math.floor(Math.random()*5)+1),amount:Math.floor(Math.random()*500)+20,category:categories[Math.floor(Math.random()*categories.length)],merchantName:'Merchant '+(i+1),transactionDate:date,description:'Transaction '+(i+1)});
}
return{fetchMonthlyTransactions:function(){var deferred=$q.defer();setTimeout(function(){var currentMonth=new Date().getMonth();var currentYear=new Date().getFullYear();var monthlyTxns=mockTransactions.filter(function(t){var txnDate=new Date(t.transactionDate);return txnDate.getMonth()===currentMonth&&txnDate.getFullYear()===currentYear;});var totalSpend=monthlyTxns.reduce(function(sum,t){return sum+t.amount;},0);deferred.resolve({currentMonth:currentYear+'-'+(currentMonth+1<10?'0':'')+(currentMonth+1),totalSpend:totalSpend,transactionCount:monthlyTxns.length});},200);return deferred.promise;},fetchTransactions:function(dateRange){var deferred=$q.defer();setTimeout(function(){var filtered=mockTransactions;if(dateRange&&dateRange.startDate&&dateRange.endDate){filtered=mockTransactions.filter(function(t){var txnDate=new Date(t.transactionDate);return txnDate>=new Date(dateRange.startDate)&&txnDate<=new Date(dateRange.endDate);});}
deferred.resolve(angular.copy(filtered));},300);return deferred.promise;},fetchCardTransactions:function(cardId){var deferred=$q.defer();setTimeout(function(){var cardTxns=mockTransactions.filter(function(t){return t.cardId===cardId;});deferred.resolve(angular.copy(cardTxns));},200);return deferred.promise;}};
}]);
})();