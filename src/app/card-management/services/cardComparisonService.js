(function(){
'use strict';
angular.module('creditCardApp').factory('cardComparisonService',['$filter',function($filter){
return{
compareCards:function(allCards,selectedCardId){
if(!allCards||allCards.length===0){
return null;
}
const selectedCard=allCards.find(function(c){return c.cardId===selectedCardId;});
if(!selectedCard){
return null;
}
const comparison=allCards.map(function(card){
return{
cardId:card.cardId,
cardName:card.cardName,
monthlySpend:card.monthlySpend,
utilizationRate:((card.outstandingAmount/card.totalLimit)*100).toFixed(2),
isSelected:card.cardId===selectedCardId
};
});
const sortedComparison=$filter('orderBy')(comparison,'-monthlySpend');
return sortedComparison;
}
};
}]);
})();