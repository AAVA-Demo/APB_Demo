(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardFactory',['$q','$timeout',function($q,$timeout){
const factory={};
const mockCards=[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,outstandingAmount:25000}
];
factory.getCards=function(){
const deferred=$q.defer();
$timeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
return factory;
}]);
})();