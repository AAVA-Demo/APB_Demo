(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var mockCards=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardName:'Visa Platinum',creditLimit:50000,balance:12000,availableCredit:38000,monthlySpend:5000},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardName:'MasterCard Gold',creditLimit:30000,balance:8000,availableCredit:22000,monthlySpend:3000},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardName:'Amex Blue',creditLimit:40000,balance:15000,availableCredit:25000,monthlySpend:4500}];
this.getAllCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},500);
return deferred.promise;
};
}]);
})();