(function(){
'use strict';
angular.module('creditCardModule').service('CardManagementService',['$q','CreditCardDataFactory','UserProfileFactory','TransactionService',function($q,CreditCardDataFactory,UserProfileFactory,TransactionService){
var self=this;
self.getAllCards=function(userId){
var deferred=$q.defer();
UserProfileFactory.getUserCards(userId).then(function(cardIds){
var cardPromises=[];
angular.forEach(cardIds,function(cardId){
cardPromises.push(CreditCardDataFactory.getCardDetails(cardId));
});
$q.all(cardPromises).then(function(cards){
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
return TransactionService.getCardSpendSummary(cardId);
};
}]);
})();