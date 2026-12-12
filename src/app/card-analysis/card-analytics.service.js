(function(){
'use strict';
angular.module('creditCardApp').service('CardAnalyticsService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.getCardAnalytics=function(cardId){
return CreditCardDataFactory.getCardTransactions(cardId).then(function(transactions){
var monthlyMap={};
transactions.forEach(function(txn){
var monthKey=txn.transactionDate.getFullYear()+'-'+(txn.transactionDate.getMonth()+1);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,amount:0};
}
monthlyMap[monthKey].amount+=txn.amount;
});
var monthlyTrends=Object.keys(monthlyMap).map(function(key){
return monthlyMap[key];
}).sort(function(a,b){
return a.month.localeCompare(b.month);
});
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
return CreditCardDataFactory.getAllCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
var utilizationRate=card?(card.outstandingAmount/card.totalLimit)*100:0;
return{
cardId:cardId,
cardNumber:card?card.cardNumber:'Unknown',
monthlySpend:totalSpend,
utilizationRate:utilizationRate,
monthlyTrends:monthlyTrends
};
});
});
};
}]);
})();