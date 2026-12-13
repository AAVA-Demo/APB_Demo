(function(){
'use strict';
angular.module('cardTrackingModule').service('SpendAnalysisService',['TransactionServiceFactory','$q',function(TransactionServiceFactory,$q){
this.analyzeCardSpend=function(cardId){
return TransactionServiceFactory.getTransactionsByCard(cardId).then(function(transactions){
const monthlySpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
const categoryMap={};
transactions.forEach(function(txn){
const category=txn.category||'Miscellaneous';
if(!categoryMap[category]){
categoryMap[category]={category:category,amount:0};
}
categoryMap[category].amount+=txn.amount;
});
return{cardId:cardId,monthlySpend:monthlySpend,categoryBreakdown:Object.values(categoryMap),transactionCount:transactions.length};
});
};
}]);
})();