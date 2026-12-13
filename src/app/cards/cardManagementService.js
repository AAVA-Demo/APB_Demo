(function(){
'use strict';
angular.module('creditCardApp').service('cardManagementService',['userProfileFactory','creditCardDataFactory','$q','$cacheFactory',function(userProfileFactory,creditCardDataFactory,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('cardManagementCache');
var state={cards:[],activeCardId:null,isLoading:false};
self.loadUserCards=function(){
var cached=cache.get('userCards');
if(cached){
state.cards=cached;
return $q.resolve(cached);
}
state.isLoading=true;
return userProfileFactory.getUserProfile().then(function(profile){
var cardPromises=profile.associatedCardIds.map(function(cardId){
return creditCardDataFactory.getCardDetails(cardId);
});
return $q.all(cardPromises);
}).then(function(cards){
state.cards=cards;
state.isLoading=false;
cache.put('userCards',cards);
return cards;
}).catch(function(error){
state.isLoading=false;
return $q.reject(error);
});
};
self.getState=function(){
return state;
};
self.setActiveCard=function(cardId){
state.activeCardId=cardId;
};
}]);
})();