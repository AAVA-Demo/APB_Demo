(function(){
'use strict';
angular.module('cardManagementModule')
.service('CardService',['CreditCardDataFactory','TransactionFactory','UserProfileFactory','$q',function(CreditCardDataFactory,TransactionFactory,UserProfileFactory,$q){
var self=this;
this.getAllCards=function(userId){
return UserProfileFactory.getUserCards(userId).then(function(cardIds){
return CreditCardDataFactory.fetchAllCards(userId);
}).then(function(cards){
var ids=cards.map(function(c){return c.cardId;});
return TransactionFactory.getCardSpend(ids).then(function(spendData){
angular.forEach(cards,function(card){
card.currentMonthSpend=spendData[card.cardId]||card.currentMonthSpend;
});
return cards;
});
});
};
this.getCardDetails=function(cardId){
return $q.all({
card:CreditCardDataFactory.fetchCardById(cardId),
trend:TransactionFactory.getMonthlyTrend(cardId,12)
});
};
this.compareCards=function(cardIds){
var promises=cardIds.map(function(id){return CreditCardDataFactory.fetchCardById(id);});
return $q.all(promises).then(function(cards){
var metrics={
utilizationRate:[],
avgMonthlySpend:[],
totalSpendLast12Months:[]
};
angular.forEach(cards,function(card){
metrics.utilizationRate.push(((card.outstandingBalance/card.creditLimit)*100).toFixed(2));
metrics.avgMonthlySpend.push(card.currentMonthSpend);
metrics.totalSpendLast12Months.push(card.currentMonthSpend*12);
});
return{cards:cards,comparisonMetrics:metrics};
});
};
}]);
})();