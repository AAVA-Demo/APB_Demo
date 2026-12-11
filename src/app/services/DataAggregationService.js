(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',DataAggregationService);
DataAggregationService.$inject=['CreditCardDataFactory','$q'];
function DataAggregationService(CreditCardDataFactory,$q){
const self=this;
self.getAggregatedKPIs=function(){
return CreditCardDataFactory.fetchAllCards().then(function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,creditUtilizationPercent:0,cardCount:0};
}
const totalMonthlySpend=cards.reduce((sum,card)=>sum+(card.monthlySpend||0),0);
const totalCreditLimit=cards.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+(card.availableCredit||0),0);
const totalOutstandingAmount=cards.reduce((sum,card)=>sum+(card.outstandingAmount||0),0);
const creditUtilizationPercent=totalCreditLimit>0?((totalCreditLimit-totalAvailableCredit)/totalCreditLimit*100).toFixed(2):0;
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstandingAmount:totalOutstandingAmount,creditUtilizationPercent:creditUtilizationPercent,cardCount:cards.length};
});
};
self.consolidateMultiCardSpending=function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,totalSpend:0,categorySpending:{}};
}
cardMap[txn.cardId].totalSpend+=txn.amount||0;
const cat=txn.category||'Miscellaneous';
if(!cardMap[txn.cardId].categorySpending[cat]){
cardMap[txn.cardId].categorySpending[cat]=0;
}
cardMap[txn.cardId].categorySpending[cat]+=txn.amount||0;
});
return Object.values(cardMap).map(function(card){
const categoryArray=Object.keys(card.categorySpending).map(function(cat){
return{category:cat,totalAmount:card.categorySpending[cat],percentage:card.totalSpend>0?((card.categorySpending[cat]/card.totalSpend)*100).toFixed(2):0};
});
return{cardId:card.cardId,cardName:'Card '+card.cardId,totalSpend:card.totalSpend,categorySpending:categoryArray};
});
};
}
})();