(function(){
'use strict';
angular.module('creditCardApp')
.service('CardManagementService',['CardRepositoryFactory','ProfileService','$q',function(CardRepositoryFactory,ProfileService,$q){
var self=this;
self.getUserCards=function(){
var deferred=$q.defer();
ProfileService.getProfile().then(function(profile){
var cardIds=profile.registeredCardIds||[];
var promises=[];
angular.forEach(cardIds,function(cardId){
promises.push(CardRepositoryFactory.getCardById(cardId));
});
$q.all(promises).then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardWiseSpendAnalysis=function(cards){
var analysis=[];
angular.forEach(cards,function(card){
analysis.push({
cardId:card.cardId,
cardNumber:card.cardNumber,
totalSpend:card.currentBalance||0,
categories:{}
});
});
return analysis;
};
}]);
})();