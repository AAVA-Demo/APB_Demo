(function(){
'use strict';
angular.module('creditCardModule').service('CardManagementService',['CardDataFactory','$q',function(CardDataFactory,$q){
var self=this;
var cachedCards=null;
this.loadAllCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return CardDataFactory.getCards().then(function(cards){
cachedCards=cards;
return cards;
},function(error){
return $q.reject(error);
});
};
this.getCardById=function(cardId){
if(cachedCards){
var card=cachedCards.find(function(c){return c.cardId===cardId;});
return $q.resolve(card);
}
return self.loadAllCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
return card;
});
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();