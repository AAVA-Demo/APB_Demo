(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
this.getAllCards=function(){
const deferred=$q.defer();
$http.get(API_BASE).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockCards=function(){
return[
{cardId:'C001',cardNumber:'**** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500},
{cardId:'C002',cardNumber:'**** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:5200},
{cardId:'C003',cardNumber:'**** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,monthlySpend:12300}
];
};
}]);
})();