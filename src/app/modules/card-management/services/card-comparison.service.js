(function(){
'use strict';
angular.module('multiCardManagement').service('CardComparisonService',CardComparisonService);
CardComparisonService.$inject=[];
function CardComparisonService(){
var service={compareCards:compareCards};
return service;
function compareCards(cards){
var comparisons=[];
for(var i=0;i<cards.length;i++){
var card=cards[i];
var utilization=card.creditLimit>0?(card.balance/card.creditLimit)*100:0;
comparisons.push({
cardId:card.cardId,
cardNumber:card.cardNumber,
utilizationRate:utilization,
monthlySpend:card.monthlySpend||0,
availableCredit:card.availableCredit,
rank:0
});
}
comparisons.sort(function(a,b){return b.utilizationRate-a.utilizationRate;});
for(var j=0;j<comparisons.length;j++){
comparisons[j].rank=j+1;
}
return comparisons;
}
}
})();