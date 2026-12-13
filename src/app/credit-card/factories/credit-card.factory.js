(function(){
'use strict';
angular.module('creditCardModule').factory('CreditCardFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardsByIds=function(cardIds){
var mockCards=[{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',bankName:'Chase',creditLimit:5000,availableCredit:3200,outstandingAmount:1800,expiryDate:'2026-12-31',status:'active'},{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'Mastercard',bankName:'Citi',creditLimit:8000,availableCredit:6500,outstandingAmount:1500,expiryDate:'2027-06-30',status:'active'},{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',bankName:'American Express',creditLimit:10000,availableCredit:7800,outstandingAmount:2200,expiryDate:'2025-09-30',status:'active'}];
var filtered=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
return $q.resolve(filtered);
};
return factory;
}]);
CreditCardFactory.$inject=['$http','$q'];
})();