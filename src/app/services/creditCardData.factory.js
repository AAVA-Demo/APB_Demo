(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','API_CONFIG'];
function CreditCardDataFactory($http,$q,API_CONFIG){
var mockCards=[{cardId:'CC001',cardNumber:'****1234',cardType:'Visa',totalLimit:50000,outstandingAmount:12000,availableCredit:38000,monthlySpend:5000},{cardId:'CC002',cardNumber:'****5678',cardType:'MasterCard',totalLimit:30000,outstandingAmount:8000,availableCredit:22000,monthlySpend:3000},{cardId:'CC003',cardNumber:'****9012',cardType:'Amex',totalLimit:70000,outstandingAmount:15000,availableCredit:55000,monthlySpend:7000}];
return{fetchAllCards:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
}};
}
})();