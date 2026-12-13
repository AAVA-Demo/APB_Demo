(function(){
'use strict';
angular.module('creditCardApp.cardManagement')
.service('CardManagementService',['$q','CardDataService','UserProfileFactory',function($q,CardDataService,UserProfileFactory){
var cachedCards=[];
var selectedCard=null;
var cacheTimestamp=null;
var CACHE_TTL=300000;
this.loadUserCards=function(){
var now=Date.now();
if(cachedCards.length>0&&cacheTimestamp&&(now-cacheTimestamp)<CACHE_TTL){
return $q.resolve(cachedCards);
}
var self=this;
return UserProfileFactory.getUserCardProfile().then(function(profile){
if(!profile||!profile.cards||profile.cards.length===0){
return[];
}
var cardPromises=profile.cards.map(function(cardId){
return CardDataService.getCardDetails(cardId);
});
return $q.all(cardPromises).then(function(cards){
cachedCards=cards.filter(function(c){return c!==null;});
cacheTimestamp=Date.now();
return cachedCards;
});
});
};
this.selectCard=function(cardId){
var found=cachedCards.find(function(c){return c.cardId===cardId;});
if(found){
selectedCard=found;
}
};
this.getSelectedCard=function(){
return selectedCard;
};
this.getCardById=function(cardId){
var found=cachedCards.find(function(c){return c.cardId===cardId;});
if(found){
return $q.resolve(found);
}
return CardDataService.getCardDetails(cardId);
};
}]);
})();