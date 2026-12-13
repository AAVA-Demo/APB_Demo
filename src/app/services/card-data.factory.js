(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const baseUrl='/api/creditcards';
const factory={};
factory.getAllCards=function(){
const deferred=$q.defer();
const mockCards=[{cardId:'CC001',cardNumber:'****1234',cardType:'Visa',bankName:'Bank A',totalLimit:50000,outstandingAmount:12000,availableCredit:38000,monthlySpend:5000,lastTransactionDate:new Date()},{cardId:'CC002',cardNumber:'****5678',cardType:'MasterCard',bankName:'Bank B',totalLimit:30000,outstandingAmount:8000,availableCredit:22000,monthlySpend:3000,lastTransactionDate:new Date()},{cardId:'CC003',cardNumber:'****9012',cardType:'Amex',bankName:'Bank C',totalLimit:70000,outstandingAmount:15000,availableCredit:55000,monthlySpend:7000,lastTransactionDate:new Date()}];
setTimeout(function(){
deferred.resolve(mockCards);
},300);
return deferred.promise;
};
factory.getCardsByUser=function(userId){
return factory.getAllCards();
};
factory.getCardDetails=function(cardId){
return factory.getAllCards().then(function(cards){
return cards.find(function(c){return c.cardId===cardId;})||null;
});
};
return factory;
}]);
})();