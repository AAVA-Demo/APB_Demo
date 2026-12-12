(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',CreditCardService);
CreditCardService.$inject=['$http','$q'];
function CreditCardService($http,$q){
const API_BASE='/api/creditcards';
this.getAllCards=function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/user/'+userId).then(function(response){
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
{cardId:'CC001',userId:'U001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Travel Rewards Card',creditLimit:50000,currentBalance:12000,availableCredit:38000,outstandingAmount:12000,status:'Active',expiryDate:'12/25'},
{cardId:'CC002',userId:'U001',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'Cashback Card',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000,status:'Active',expiryDate:'06/26'},
{cardId:'CC003',userId:'U001',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Premium Card',creditLimit:100000,currentBalance:25000,availableCredit:75000,outstandingAmount:25000,status:'Active',expiryDate:'03/27'}
];
};
}
})();