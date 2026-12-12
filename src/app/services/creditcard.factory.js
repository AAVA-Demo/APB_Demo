(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getAllCards=function(userId){
var deferred=$q.defer();
var mockCards=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,currentBalance:12000,availableCredit:38000,status:'Active'},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,status:'Active'},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,status:'Active'}];
deferred.resolve(mockCards);
return deferred.promise;
};
return factory;
}]);
})();