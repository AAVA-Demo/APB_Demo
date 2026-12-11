(function(){
'use strict';
angular.module('creditCardApp').service('multiCardAggregationService',[function(){
this.aggregateCardData=function(cards){
if(!cards||!Array.isArray(cards))return{totalCards:0,totalSpend:0,totalLimit:0};
const totalCards=cards.length;
const totalSpend=cards.reduce((sum,card)=>sum+(card.monthlySpend||0),0);
const totalLimit=cards.reduce((sum,card)=>sum+(card.creditLimit||0),0);
return{totalCards,totalSpend,totalLimit};
};
this.filterCards=function(cards,filterType){
if(!cards||!Array.isArray(cards))return[];
if(!filterType||filterType==='all')return cards;
return cards.filter(card=>card.cardType&&card.cardType.toLowerCase()===filterType.toLowerCase());
};
}]);
})();