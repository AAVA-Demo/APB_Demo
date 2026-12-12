(function(){
'use strict';
angular.module('creditCardApp').service('cardAnalyticsService',['transactionService',function(transactionService){
this.getCardSpendSummary=function(){
return transactionService.getAllTransactions().then(function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardNumber:txn.cardNumber,totalSpend:0,transactionCount:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
cardMap[txn.cardId].transactionCount++;
});
return Object.values(cardMap);
});
};
}]);
})();