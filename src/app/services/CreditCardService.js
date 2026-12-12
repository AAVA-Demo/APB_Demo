(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getAllCards=function(){
var deferred=$q.defer();
var mockCards=[
{cardId:'C001',cardNumber:'**** **** **** 1234',cardType:'Visa',totalLimit:50000,availableCredit:35000,outstandingAmount:15000,currentMonthSpend:8500,status:'Active',expiryDate:'12/25',cardHolderName:'John Doe'},
{cardId:'C002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',totalLimit:30000,availableCredit:22000,outstandingAmount:8000,currentMonthSpend:4200,status:'Active',expiryDate:'08/26',cardHolderName:'John Doe'},
{cardId:'C003',cardNumber:'**** **** **** 9012',cardType:'Visa',totalLimit:70000,availableCredit:50000,outstandingAmount:20000,currentMonthSpend:12000,status:'Active',expiryDate:'03/27',cardHolderName:'John Doe'}
];
setTimeout(function(){
deferred.resolve(mockCards);
},500);
return deferred.promise;
};
}]);
})();