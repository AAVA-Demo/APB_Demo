(function(){
'use strict';
angular.module('creditCardApp.cardManagement')
.service('CardDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var mockCards={
c1:{cardId:'c1',userId:'u1',cardNumber:'**** **** **** 1234',cardType:'Visa',issuer:'Chase Bank',cardholderName:'John Doe',creditLimit:10000,availableCredit:7500,currentBalance:2500,status:'active',expiryDate:'12/25',lastUpdated:new Date()},
c2:{cardId:'c2',userId:'u1',cardNumber:'**** **** **** 5678',cardType:'MasterCard',issuer:'Citi Bank',cardholderName:'John Doe',creditLimit:15000,availableCredit:12000,currentBalance:3000,status:'active',expiryDate:'06/26',lastUpdated:new Date()},
c3:{cardId:'c3',userId:'u1',cardNumber:'**** **** **** 9012',cardType:'Amex',issuer:'American Express',cardholderName:'John Doe',creditLimit:20000,availableCredit:18000,currentBalance:2000,status:'active',expiryDate:'03/27',lastUpdated:new Date()}
};
this.getCardDetails=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards[cardId];
if(card){
deferred.resolve(card);
}else{
deferred.reject('Card not found');
}
},300);
return deferred.promise;
};
}]);
})();