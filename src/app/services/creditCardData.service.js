(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
var mockCards=[
{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,expiryDate:'12/25',isActive:true},
{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:28000,outstandingBalance:2000,expiryDate:'06/26',isActive:true},
{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Visa',cardHolderName:'John Doe',creditLimit:20000,availableCredit:15000,outstandingBalance:5000,expiryDate:'09/24',isActive:true}
];
vm.getAllCards=function(){
var deferred=$q.defer();
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()},timeout:2000};
setTimeout(function(){
deferred.resolve({data:mockCards});
},500);
return deferred.promise;
};
vm.getCardById=function(cardId){
var deferred=$q.defer();
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
setTimeout(function(){
deferred.resolve({data:card});
},300);
}else{
deferred.reject({data:{error:'Card not found'}});
}
return deferred.promise;
};
}]);
})();