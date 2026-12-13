(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q',function($http,$q){
var self=this;
var mockCards=[{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',bankName:'Chase',creditLimit:5000,availableCredit:3200,outstandingAmount:1800,expiryDate:'2026-12-31',status:'active'},{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'Mastercard',bankName:'Citi',creditLimit:8000,availableCredit:6500,outstandingAmount:1500,expiryDate:'2027-06-30',status:'active'},{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',bankName:'American Express',creditLimit:10000,availableCredit:7800,outstandingAmount:2200,expiryDate:'2025-09-30',status:'active'}];
self.getAllCards=function(userId){
return $q.resolve(mockCards);
};
self.getCardsByIds=function(cardIds){
var filtered=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
return $q.resolve(filtered);
};
}]);
CreditCardDataService.$inject=['$http','$q'];
})();