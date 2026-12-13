(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['CreditCardRepository','$q',function(CreditCardRepository,$q){
var self=this;
self.aggregateCardData=function(userId){
var deferred=$q.defer();
CreditCardRepository.getAllCards(userId).then(function(cards){
var aggregated={totalCreditLimit:0,availableCredit:0,outstandingAmount:0,cardCount:cards.length};
cards.forEach(function(c){
aggregated.totalCreditLimit+=c.creditLimit;
aggregated.availableCredit+=c.availableCredit;
aggregated.outstandingAmount+=c.outstandingAmount;
});
deferred.resolve({cards:cards,aggregated:aggregated});
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();