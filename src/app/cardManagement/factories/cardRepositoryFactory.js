(function(){
'use strict';
angular.module('cardManagement').factory('CardRepositoryFactory',['$q','$timeout',function($q,$timeout){
const factory={};
const mockCards=[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',expiryDate:'12/28',creditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000,isActive:true},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',expiryDate:'06/27',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000,isActive:true},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',expiryDate:'09/29',creditLimit:70000,currentBalance:25000,availableCredit:45000,outstandingAmount:25000,isActive:true}
];
factory.getUserCards=function(){
const deferred=$q.defer();
$timeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
return factory;
}]);
})();