(function(){
'use strict';
angular.module('creditCardApp').service('TrendAnalyticsService',['TransactionDataFactory','CreditCardDataFactory','$q',function(TransactionDataFactory,CreditCardDataFactory,$q){
var self=this;
this.getMonthlyTrends=function(filters){
var dateRange={start:filters.startMonth,end:filters.endMonth};
var cardIds=filters.selectedCardIds;
return $q.all({
transactions:TransactionDataFactory.fetchTransactions(dateRange,cardIds),
cards:CreditCardDataFactory.fetchCardMetadata(cardIds)
}).then(function(results){
var transactions=results.transactions;
var cards=results.cards;
var cardMap={};
cards.forEach(function(c){cardMap[c.cardId]=c;});
var trendMap={};
transactions.forEach(function(txn){
var month=txn.transactionDate.substring(0,7);
var key=month+'_'+txn.cardId;
if(!trendMap[key]){
trendMap[key]={month:month,cardId:txn.cardId,totalSpend:0,transactionCount:0};
}
trendMap[key].totalSpend+=txn.amount;
trendMap[key].transactionCount++;
});
var cardSummaries={};
Object.keys(trendMap).forEach(function(key){
var trend=trendMap[key];
if(!cardSummaries[trend.cardId]){
var card=cardMap[trend.cardId]||{cardId:trend.cardId,cardName:'Unknown',cardType:'Unknown'};
cardSummaries[trend.cardId]={cardId:card.cardId,cardName:card.cardName,cardType:card.cardType,totalSpend:0,monthlyTrends:[]};
}
cardSummaries[trend.cardId].monthlyTrends.push(trend);
cardSummaries[trend.cardId].totalSpend+=trend.totalSpend;
});
return Object.values(cardSummaries);
});
};
}]);
})();