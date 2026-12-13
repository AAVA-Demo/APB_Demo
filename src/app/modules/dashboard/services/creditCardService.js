(function(){
'use strict';
angular.module('creditCardDashboardModule').service('CreditCardService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getAllCards=function(){
var deferred=$q.defer();
var mockCards=[{cardId:'CC001',cardName:'Visa Platinum',cardNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,status:'Active'},{cardId:'CC002',cardName:'MasterCard Gold',cardNumber:'**** **** **** 5678',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,status:'Active'},{cardId:'CC003',cardName:'Amex Blue',cardNumber:'**** **** **** 9012',creditLimit:40000,availableCredit:30000,outstandingAmount:10000,status:'Active'}];
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();