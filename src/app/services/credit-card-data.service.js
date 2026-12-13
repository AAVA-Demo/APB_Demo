(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var self=this;
var mockCards=[{cardId:'card-001',userId:'user-001',cardNumber:'****1234',cardType:'Visa',cardNetwork:'Visa',issuer:'Bank A',creditLimit:50000,outstandingAmount:12000,availableCredit:38000,monthlySpend:5000,isActive:true,activationDate:new Date('2023-01-15')},{cardId:'card-002',userId:'user-001',cardNumber:'****5678',cardType:'Mastercard',cardNetwork:'Mastercard',issuer:'Bank B',creditLimit:30000,outstandingAmount:8000,availableCredit:22000,monthlySpend:3000,isActive:true,activationDate:new Date('2023-03-20')},{cardId:'card-003',userId:'user-001',cardNumber:'****9012',cardType:'Amex',cardNetwork:'American Express',issuer:'Bank C',creditLimit:70000,outstandingAmount:15000,availableCredit:55000,monthlySpend:7000,isActive:true,activationDate:new Date('2022-11-10')}];
self.getAllCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
self.getCardsByIds=function(cardIds){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockCards.filter(function(card){
return cardIds.indexOf(card.cardId)!==-1;
});
deferred.resolve(angular.copy(filtered));
},300);
return deferred.promise;
};
self.getCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
deferred.resolve(card?angular.copy(card):null);
},200);
return deferred.promise;
};
}]);
})();