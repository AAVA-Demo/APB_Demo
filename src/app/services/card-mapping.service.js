(function(){
'use strict';
angular.module('creditCardApp').service('CardMappingService',[function(){
var self=this;
var cardMap={};
self.setCardMap=function(cards){
cardMap={};
angular.forEach(cards,function(card){
cardMap[card.cardId]=card.cardNumber||'Unknown Card';
});
};
self.getCardName=function(cardId){
return cardMap[cardId]||'Unknown Card';
};
}]);
})();