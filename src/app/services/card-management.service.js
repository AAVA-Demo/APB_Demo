(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CreditCardDataFactory','TransactionFactory','$q','$cacheFactory',function(CreditCardDataFactory,TransactionFactory,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('cardCache');
vm.getAllCards=function(userId){
var cached=cache.get('cards_'+userId);
if(cached){return $q.resolve(cached);}
return CreditCardDataFactory.fetchCards(userId).then(function(cards){
cache.put('cards_'+userId,cards);
return cards;
});
};
vm.getCardDetails=function(cardId){
var deferred=$q.defer();
var cachedCards=cache.get('cards_user1');
var card=null;
if(cachedCards){
angular.forEach(cachedCards,function(c){
if(c.cardId===cardId){card=c;}
});
}
if(card){
TransactionFactory.getCardSpend(cardId).then(function(spend){
var details={card:card,spend:spend};
deferred.resolve(details);
},function(error){
deferred.reject(error);
});
}else{
deferred.reject('Card not found');
}
return deferred.promise;
};
}]);
})();