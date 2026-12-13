(function(){
'use strict';
angular.module('creditCardApp').service('SpendAnalysisService',['TransactionDataService','$q',function(TransactionDataService,$q){
this.analyzeCardSpend=function(cardId){
return TransactionDataService.fetchTransactions(null,null,cardId).then(function(transactions){
var monthlySpend=0;
var monthMap={};
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
var monthKey=txn.date.getFullYear()+'-'+(txn.date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,amount:0};
}
monthMap[monthKey].amount+=txn.amount;
});
var spendTrend=[];
for(var month in monthMap){
spendTrend.push(monthMap[month]);
}
spendTrend.sort(function(a,b){
return a.month.localeCompare(b.month);
});
var utilizationPercentage=0;
return{cardId:cardId,monthlySpend:monthlySpend,spendTrend:spendTrend,utilizationPercentage:utilizationPercentage};
});
};
}]);
})();