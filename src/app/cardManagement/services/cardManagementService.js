(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['$q','AuthService','CardRepositoryFactory','CardAnalyticsService',function($q,AuthService,CardRepositoryFactory,CardAnalyticsService){
const self=this;
const cardMap=new Map();
self.loadUserCards=function(){
const deferred=$q.defer();
AuthService.validateUser().then(function(user){
return CardRepositoryFactory.getUserCards();
}).then(function(cards){
cards.forEach(function(card){
cardMap.set(card.cardId,card);
});
deferred.resolve(cards);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.setSelectedCard=function(cardId){
const deferred=$q.defer();
const card=cardMap.get(cardId);
if(!card){
deferred.reject('Card not found');
return deferred.promise;
}
CardAnalyticsService.getCardSpendAnalysis(cardId).then(function(analytics){
deferred.resolve({card:card,analytics:analytics});
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();