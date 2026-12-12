(function(){
'use strict';
angular.module('creditCardApp')
.service('cardMonitoringService',['cardInfoFactory','userProfileService','$q',function(cardInfoFactory,userProfileService,$q){
var self=this;
self.getUserCards=function(){
return userProfileService.getProfile().then(function(profile){
var cardIds=profile.associatedCardIds||[];
var promises=cardIds.map(function(cardId){
return cardInfoFactory.getCardDetails(cardId);
});
return $q.all(promises);
});
};
self.getCardSpendAnalysis=function(cardId){
return cardInfoFactory.getCardDetails(cardId).then(function(card){
return{
cardId:card.cardId,
monthlySpend:card.currentBalance||0,
usagePercentage:card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0
};
});
};
}]);
})();