(function(){
'use strict';
angular.module('app.cards')
.service('CardAggregationService',['CardDataFactory','CardUtilizationService','$q',function(CardDataFactory,CardUtilizationService,$q){
var self=this;
self.aggregateCardData=function(cardIds){
var promises=[];
angular.forEach(cardIds,function(cardId){
promises.push(CardDataFactory.getCardDetails(cardId));
});
return $q.all(promises).then(function(cards){
angular.forEach(cards,function(card){
if(card){
card.utilization=CardUtilizationService.calculateUtilization(card);
}
});
return cards.filter(function(c){return c!==null;});
});
};
self.getAllCardsAggregated=function(userId){
return CardDataFactory.getAllCards(userId).then(function(cards){
angular.forEach(cards,function(card){
card.utilization=CardUtilizationService.calculateUtilization(card);
});
return cards;
});
};
}]);
})();