(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
var apiBase='/api';
var mockCards=[{cardId:'card001',userId:'user123',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,currentMonthSpend:8500,expiryDate:'12/2026',status:'Active'},{cardId:'card002',userId:'user123',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,currentMonthSpend:4200,expiryDate:'06/2025',status:'Active'},{cardId:'card003',userId:'user123',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Rewards',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,currentMonthSpend:12300,expiryDate:'09/2027',status:'Active'}];
vm.getAllCards=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards.filter(function(c){return c.userId===userId;}));
},300);
return deferred.promise;
};
vm.getCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({error:'Card not found'});
}
},200);
return deferred.promise;
};
}]);
})();