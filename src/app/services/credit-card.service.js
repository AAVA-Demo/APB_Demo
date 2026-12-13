(function(){
'use strict';
angular.module('app.services').service('CreditCardService',CreditCardService);
CreditCardService.$inject=['$http','$q','AuthService'];
function CreditCardService($http,$q,AuthService){
var vm=this;
var cache={data:null,timestamp:null,ttl:60000};
var mockCards=[
{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,outstandingBalance:12500,availableCredit:37500,monthlySpend:8200,expiryDate:'12/25',status:'Active'},
{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,outstandingBalance:5000,availableCredit:25000,monthlySpend:3500,expiryDate:'06/26',status:'Active'},
{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:75000,outstandingBalance:22000,availableCredit:53000,monthlySpend:15000,expiryDate:'09/27',status:'Active'}
];
vm.getAllCards=function(){
var deferred=$q.defer();
if(cache.data&&(Date.now()-cache.timestamp)<cache.ttl){
deferred.resolve(angular.copy(cache.data));
return deferred.promise;
}
setTimeout(function(){
cache.data=angular.copy(mockCards);
cache.timestamp=Date.now();
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
vm.getCardById=function(cardId){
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
};
}
})();