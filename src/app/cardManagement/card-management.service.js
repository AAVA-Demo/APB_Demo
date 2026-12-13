(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['$q','CardRepositoryFactory','UserProfileFactory','EncryptionService',function($q,CardRepositoryFactory,UserProfileFactory,EncryptionService){
let cachedPortfolio=null;
this.loadUserCards=function(){
return UserProfileFactory.getUserProfile().then(function(profile){
return CardRepositoryFactory.fetchCardsByIds(profile.linkedCardIds);
}).then(function(cards){
const decryptedCards=EncryptionService.decryptCardData(cards);
cachedPortfolio={userId:'user_123',cards:decryptedCards,selectedCardId:null,totalCards:decryptedCards.length};
return cachedPortfolio;
});
};
this.selectCard=function(cardId){
if(!cachedPortfolio||!cachedPortfolio.cards){
return $q.reject('No cards loaded');
}
const card=cachedPortfolio.cards.find(c=>c.cardId===cardId);
if(card){
cachedPortfolio.selectedCardId=cardId;
return $q.resolve(card);
}
return $q.reject('Card not found');
};
}]);
})();