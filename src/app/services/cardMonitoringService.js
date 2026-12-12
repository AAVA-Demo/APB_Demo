(function(){
'use strict';
angular.module('creditCardApp')
.service('CardMonitoringService',['CardInfoFactory','UserProfileService','$q',function(CardInfoFactory,UserProfileService,$q){
var self=this;
self.getUserCards=function(){
var deferred=$q.defer();
UserProfileService.getProfile().then(function(profile){
var cardIds=profile.associatedCardIds||[];
var promises=[];
angular.forEach(cardIds,function(cardId){
promises.push(CardInfoFactory.getCardDetails(cardId));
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
self.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
CardInfoFactory.getCardDetails(cardId).then(function(card){
var analysis={cardId:cardId,totalSpend:card.currentBalance||0,categories:{}};
deferred.resolve(analysis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();