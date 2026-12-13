(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['CreditCardDataFactory','UserProfileFactory','CacheService','$q',function(CreditCardDataFactory,UserProfileFactory,CacheService,$q){
const CACHE_KEY='userCards';
this.loadUserCards=function(){
const cached=CacheService.get(CACHE_KEY);
if(cached){
return $q.resolve(cached);
}
return UserProfileFactory.getProfile().then(function(profile){
return CreditCardDataFactory.getCardsByUserId(profile.userId);
}).then(function(cards){
CacheService.put(CACHE_KEY,cards);
cards.forEach(function(card){
CacheService.put('card_'+card.cardId,card);
});
return cards;
});
};
this.selectCard=function(cardId){
const cached=CacheService.get('card_'+cardId);
if(cached){
return $q.resolve(cached);
}
const allCards=CacheService.get(CACHE_KEY);
if(allCards){
const card=allCards.find(function(c){return c.cardId===cardId;});
if(card){
CacheService.put('card_'+cardId,card);
return $q.resolve(card);
}
}
return $q.reject('Card not found');
};
}]);
})();