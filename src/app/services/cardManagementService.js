(function(){
'use strict';
angular.module('creditCardApp').service('cardManagementService',[function(){
var cachedCards=[];
var selectedCard=null;
this.cacheCards=function(cards){
cachedCards=cards;
};
this.getCachedCards=function(){
return cachedCards;
};
this.setSelectedCard=function(cardId){
selectedCard=cachedCards.find(function(card){return card.cardId===cardId;});
return selectedCard;
};
this.getSelectedCard=function(){
return selectedCard;
};
this.calculateSpendSummary=function(transactions){
if(!transactions||transactions.length===0){return{monthlySpend:0,transactionCount:0,topCategory:'N/A',lastTransactionDate:null};}
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){categoryMap[t.category]=0;}
categoryMap[t.category]+=t.amount;
});
var topCategory=Object.keys(categoryMap).reduce(function(a,b){return categoryMap[a]>categoryMap[b]?a:b;},'N/A');
var lastDate=transactions.reduce(function(latest,t){
var tDate=new Date(t.transactionDate);
return tDate>latest?tDate:latest;
},new Date(0));
return{monthlySpend:totalSpend,transactionCount:transactions.length,topCategory:topCategory,lastTransactionDate:lastDate};
};
}]);
})();