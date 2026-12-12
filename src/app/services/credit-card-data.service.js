(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var mockCards=[{cardId:'card-001',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,expiryDate:'12/25',isActive:true,lastUpdated:new Date()},{cardId:'card-002',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'Mastercard',creditLimit:30000,availableCredit:28000,outstandingBalance:2000,expiryDate:'06/26',isActive:true,lastUpdated:new Date()},{cardId:'card-003',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,expiryDate:'09/27',isActive:true,lastUpdated:new Date()}];
var mockSummary={totalCreditLimit:150000,totalAvailableCredit:113000,totalOutstandingBalance:37000};
return{
fetchCards:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
},
getSummary:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockSummary));
},200);
return deferred.promise;
}
};
}]);
})();