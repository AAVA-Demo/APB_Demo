(function(){
'use strict';
angular.module('multiCardModule').service('CreditCardInfoService',['$http','$q',function($http,$q){
this.getCards=function(){
var deferred=$q.defer();
var mockCards=[{cardId:'CC001',cardName:'Visa Platinum',cardNumber:'**** **** **** 1234',cardType:'Visa',expiryDate:'12/2026',status:'Active',creditLimit:50000,availableCredit:35000,outstandingAmount:15000},{cardId:'CC002',cardName:'MasterCard Gold',cardNumber:'**** **** **** 5678',cardType:'MasterCard',expiryDate:'08/2025',status:'Active',creditLimit:30000,availableCredit:20000,outstandingAmount:10000},{cardId:'CC003',cardName:'Amex Blue',cardNumber:'**** **** **** 9012',cardType:'Amex',expiryDate:'05/2027',status:'Active',creditLimit:40000,availableCredit:30000,outstandingAmount:10000}];
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();