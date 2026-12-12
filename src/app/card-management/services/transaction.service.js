(function(){
'use strict';
angular.module('cardManagementModule').service('TransactionService',['$http','ApiGatewayService',function($http,ApiGatewayService){
this.getCardTransactions=function(cardId){
return ApiGatewayService.get('/transactions?cardId='+cardId).then(function(transactions){
var totalSpend=0;
var categoryBreakdown={};
transactions.forEach(function(txn){
totalSpend+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!categoryBreakdown[cat]){
categoryBreakdown[cat]=0;
}
categoryBreakdown[cat]+=txn.amount;
});
return{
cardId:cardId,
monthlySpend:totalSpend,
categoryBreakdown:Object.keys(categoryBreakdown).map(function(k){
return{category:k,amount:categoryBreakdown[k]};
}),
transactionCount:transactions.length,
averageTransactionAmount:totalSpend/transactions.length
};
});
};
}]);
})();