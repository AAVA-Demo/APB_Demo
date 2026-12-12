(function(){
'use strict';
angular.module('creditCardApp')
.service('cardManagementService',['cardRepositoryFactory','profileService','$q',function(cardRepositoryFactory,profileService,$q){
var self=this;
self.getUserCards=function(){
return profileService.getProfile().then(function(profile){
var cardIds=profile.registeredCardIds||[];
var promises=cardIds.map(function(cardId){
return cardRepositoryFactory.getCardById(cardId);
});
return $q.all(promises);
});
};
self.getCardWiseSpendAnalysis=function(){
return self.getUserCards().then(function(cards){
return cards.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
monthlySpend:card.currentBalance||0,
percentage:card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0
};
});
});
};
}]);
})();