(function(){
'use strict';
angular.module('creditCardApp.shared').factory('CreditCardAPIFactory',CreditCardAPIFactory);
CreditCardAPIFactory.$inject=['$http','$q'];
function CreditCardAPIFactory($http,$q){
var baseUrl='/api/creditcards';
return{
getCreditCards:getCreditCards
};
function getCreditCards(token){
var deferred=$q.defer();
var mockData=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,status:'Active'},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,monthlySpend:12000,status:'Active'},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:100000,availableCredit:85000,outstandingAmount:15000,monthlySpend:9500,status:'Active'}];
deferred.resolve(mockData);
return deferred.promise;
}
}
})();