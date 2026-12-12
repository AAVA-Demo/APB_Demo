(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getCardDetails=function(cardIds){
var deferred=$q.defer();
var mockCards=[
{cardId:'C001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',totalLimit:50000,availableCredit:35000,outstandingBalance:15000,status:'Active',expiryDate:'12/25'},
{cardId:'C002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',totalLimit:30000,availableCredit:22000,outstandingBalance:8000,status:'Active',expiryDate:'08/26'},
{cardId:'C003',cardNumber:'**** **** **** 9012',cardType:'Visa',cardHolderName:'John Doe',totalLimit:70000,availableCredit:50000,outstandingBalance:20000,status:'Active',expiryDate:'03/27'}
];
var filtered=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
setTimeout(function(){
deferred.resolve(filtered);
},400);
return deferred.promise;
};
}]);
})();