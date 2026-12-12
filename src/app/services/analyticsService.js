(function(){
'use strict';
angular.module('creditCardApp')
.service('analyticsService',['transactionDataFactory','categorizationService','$q',function(transactionDataFactory,categorizationService,$q){
var self=this;
self.getSpendingAnalytics=function(){
return transactionDataFactory.fetchTransactions().then(function(transactions){
var categorized=categorizationService.categorize(transactions);
var categorySpending={};
var monthlyTrends={};
var totalSpend=0;
angular.forEach(categorized,function(txn){
if(!categorySpending[txn.category]){
categorySpending[txn.category]=0;
}
categorySpending[txn.category]+=txn.amount;
totalSpend+=txn.amount;
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyTrends[month]){
monthlyTrends[month]=0;
}
monthlyTrends[month]+=txn.amount;
});
var monthlyArray=Object.keys(monthlyTrends).sort().map(function(month){
return{month:month,amount:monthlyTrends[month]};
});
return{
categorySpending:categorySpending,
monthlyTrends:monthlyArray,
totalSpend:totalSpend
};
});
};
}]);
})();