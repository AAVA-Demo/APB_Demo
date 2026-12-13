(function(){
'use strict';
angular.module('creditCardApp.cardManagement').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
fetchCards:function(){
const deferred=$q.defer();
$http.get(API_BASE+'/cards').then(function(response){
const mockCards=[
{cardId:'C001',cardType:'Visa Platinum',cardNumber:'4532123456789012',cardHolderName:'John Doe',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,expiryDate:'12/2025',status:'Active'},
{cardId:'C002',cardType:'MasterCard Gold',cardNumber:'5412345678901234',cardHolderName:'John Doe',creditLimit:15000,availableCredit:12000,outstandingBalance:3000,expiryDate:'06/2026',status:'Active'},
{cardId:'C003',cardType:'Amex Blue',cardNumber:'371234567890123',cardHolderName:'John Doe',creditLimit:8000,availableCredit:6000,outstandingBalance:2000,expiryDate:'09/2024',status:'Active'}
];
deferred.resolve(mockCards);
},function(error){
const mockCards=[
{cardId:'C001',cardType:'Visa Platinum',cardNumber:'4532123456789012',cardHolderName:'John Doe',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,expiryDate:'12/2025',status:'Active'},
{cardId:'C002',cardType:'MasterCard Gold',cardNumber:'5412345678901234',cardHolderName:'John Doe',creditLimit:15000,availableCredit:12000,outstandingBalance:3000,expiryDate:'06/2026',status:'Active'},
{cardId:'C003',cardType:'Amex Blue',cardNumber:'371234567890123',cardHolderName:'John Doe',creditLimit:8000,availableCredit:6000,outstandingBalance:2000,expiryDate:'09/2024',status:'Active'}
];
deferred.resolve(mockCards);
});
return deferred.promise;
},
fetchCardById:function(cardId){
const deferred=$q.defer();
this.fetchCards().then(function(cards){
const card=cards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject('Card not found');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();