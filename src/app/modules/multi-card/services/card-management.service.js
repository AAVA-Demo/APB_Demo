(function(){
'use strict';
angular.module('multiCardModule').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['UserProfileFactory','MultiCardDataFactory','$q'];
function CardManagementService(UserProfileFactory,MultiCardDataFactory,$q){
this.loadUserCards=function(){
const deferred=$q.defer();
UserProfileFactory.getUserProfile().then(function(profile){
MultiCardDataFactory.getAllCardsDetails(profile.cardIds).then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
return MultiCardDataFactory.getCardDetails(cardId);
};
}
})();