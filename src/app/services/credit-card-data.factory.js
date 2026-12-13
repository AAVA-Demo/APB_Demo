(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','API_ENDPOINTS','AuthFactory',function($http,$q,API_ENDPOINTS,AuthFactory){
var mockCards=[{cardId:'CC001',cardNumber:'****1234',cardType:'Visa',bankName:'Chase Bank',creditLimit:10000,outstandingAmount:2500,availableCredit:7500,expiryDate:'12/2025'},{cardId:'CC002',cardNumber:'****5678',cardType:'MasterCard',bankName:'Citi Bank',creditLimit:15000,outstandingAmount:5000,availableCredit:10000,expiryDate:'06/2026'},{cardId:'CC003',cardNumber:'****9012',cardType:'Amex',bankName:'American Express',creditLimit:20000,outstandingAmount:8000,availableCredit:12000,expiryDate:'09/2027'}];
function getAllCards(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
}
function fetchCardById(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(angular.copy(card));
}else{
deferred.reject('Card not found');
}
},200);
return deferred.promise;
}
return{getAllCards:getAllCards,fetchAllCards:getAllCards,fetchCardById:fetchCardById};
}]);
})();