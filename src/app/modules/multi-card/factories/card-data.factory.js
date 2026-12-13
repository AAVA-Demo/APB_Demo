(function(){
'use strict';
angular.module('creditCardApp.multiCard').factory('CardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const factory={};
const mockCards=[
{cardId:'CC001',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:10000,availableCredit:8749.50,outstandingBalance:1250.50,lastUpdated:new Date()},
{cardId:'CC002',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Bank B',creditLimit:15000,availableCredit:11599.25,outstandingBalance:3400.75,lastUpdated:new Date()},
{cardId:'CC003',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:5000,availableCredit:4500.00,outstandingBalance:500.00,lastUpdated:new Date()}
];
factory.getAllCards=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},200);
return deferred.promise;
};
factory.getCardDetails=function(cardId){
const deferred=$q.defer();
setTimeout(function(){
const card=mockCards.find(c=>c.cardId===cardId);
if(card){
deferred.resolve(card);
}else{
deferred.reject('Card not found');
}
},200);
return deferred.promise;
};
return factory;
}]);
})();