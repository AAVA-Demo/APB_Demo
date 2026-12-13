(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q',function($http,$q){
var self=this;
var mockCards=[{cardId:'cc1',cardNumber:'****1234',cardType:'Visa',creditLimit:10000,currentBalance:3500,availableCredit:6500,outstandingAmount:3500,status:'Active'},{cardId:'cc2',cardNumber:'****5678',cardType:'MasterCard',creditLimit:15000,currentBalance:5000,availableCredit:10000,outstandingAmount:5000,status:'Active'},{cardId:'cc3',cardNumber:'****9012',cardType:'Amex',creditLimit:20000,currentBalance:8000,availableCredit:12000,outstandingAmount:8000,status:'Active'}];
self.getAllCards=function(userId){
var deferred=$q.defer();
setTimeout(function(){deferred.resolve(angular.copy(mockCards));},300);
return deferred.promise;
};
self.getCardsByIds=function(cardIds){
var deferred=$q.defer();
var filtered=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
setTimeout(function(){deferred.resolve(angular.copy(filtered));},300);
return deferred.promise;
};
}]);
})();