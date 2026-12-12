(function(){
'use strict';
angular.module('multiCardModule').factory('MultiCardDataFactory',MultiCardDataFactory);
MultiCardDataFactory.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function MultiCardDataFactory($http,$q,API_ENDPOINTS,AuthService){
const mockCardsDetail=[{cardId:'cc001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Chase',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,utilizationRate:25,status:'active',expiryDate:'12/25',lastTransactionDate:new Date()},{cardId:'cc002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Citi',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,utilizationRate:20,status:'active',expiryDate:'06/26',lastTransactionDate:new Date()},{cardId:'cc003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'American Express',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,utilizationRate:25,status:'active',expiryDate:'09/27',lastTransactionDate:new Date()}];
return{getCardDetails:function(cardId){
const deferred=$q.defer();
setTimeout(function(){
const card=mockCardsDetail.find(c=>c.cardId===cardId);
if(card){
deferred.resolve(angular.copy(card));
}else{
deferred.reject('Card not found');
}
},200);
return deferred.promise;
},getAllCardsDetails:function(cardIds){
const deferred=$q.defer();
setTimeout(function(){
const cards=mockCardsDetail.filter(c=>cardIds.includes(c.cardId));
deferred.resolve(angular.copy(cards));
},300);
return deferred.promise;
}};
}
})();