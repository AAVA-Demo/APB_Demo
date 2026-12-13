(function(){
'use strict';
angular.module('creditCardApp.cardManagement').service('CardManagementService',['$q','$http','CreditCardDataFactory','UserProfileFactory',function($q,$http,CreditCardDataFactory,UserProfileFactory){
var cachedCards=[];
var selectedCard=null;
this.loadCards=function(cardIds){
var deferred=$q.defer();
var promises=cardIds.map(function(cardId){
return CreditCardDataFactory.getCardById(cardId);
});
$q.all(promises).then(function(cards){
cachedCards=cards;
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getAllCardsForUser=function(userId){
var deferred=$q.defer();
CreditCardDataFactory.getAllCards(userId).then(function(cards){
cachedCards=cards;
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.setSelectedCard=function(cardId){
var card=cachedCards.find(function(c){return c.cardId===cardId;});
if(card){
selectedCard=card;
return card;
}
return null;
};
this.getSelectedCard=function(){
return selectedCard;
};
this.getCachedCards=function(){
return cachedCards;
};
}]);
})();