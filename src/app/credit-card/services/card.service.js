(function(){
'use strict';
angular.module('creditCardModule').factory('CardService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var mockCards=[{cardId:'card-001',cardNumber:'4532123456789012',maskedCardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Visa',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,monthlySpend:2100,expiryDate:'12/25',status:'active',issuerBank:'Chase Bank'},{cardId:'card-002',cardNumber:'5412345678901234',maskedCardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1200,expiryDate:'06/26',status:'active',issuerBank:'Citi Bank'},{cardId:'card-003',cardNumber:'378282246310005',maskedCardNumber:'**** ****** *0005',cardHolderName:'John Doe',cardType:'Amex',creditLimit:15000,availableCredit:11500,outstandingAmount:3500,monthlySpend:950.75,expiryDate:'09/24',status:'active',issuerBank:'American Express'}];
var mockSpendingData={'card-001':{cardId:'card-001',month:'2024-12',totalSpend:2100,transactionCount:28,lastUpdated:new Date()},'card-002':{cardId:'card-002',month:'2024-12',totalSpend:1200,transactionCount:18,lastUpdated:new Date()},'card-003':{cardId:'card-003',month:'2024-12',totalSpend:950.75,transactionCount:16,lastUpdated:new Date()}};
function getAllCards(){
var deferred=$q.defer();
var token=AuthService.getToken();
setTimeout(function(){
deferred.resolve({data:mockCards});
},600);
return deferred.promise;
}
function getCardById(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve({data:card});
}else{
deferred.reject({error:'Card not found'});
}
},400);
return deferred.promise;
}
function getCardSpending(cardId){
var deferred=$q.defer();
setTimeout(function(){
var spending=mockSpendingData[cardId];
if(spending){
deferred.resolve({data:spending});
}else{
deferred.reject({error:'Spending data not found'});
}
},500);
return deferred.promise;
}
return{getAllCards:getAllCards,getCardById:getCardById,getCardSpending:getCardSpending};
}]);
})();