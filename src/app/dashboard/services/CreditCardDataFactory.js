(function(){
'use strict';
angular.module('app.dashboard')
.factory('CreditCardDataFactory',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var factory={};
factory.getCardsSummary=function(userId){
var mockData=[
{cardId:'card001',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,currentMonthSpend:8500,cardNumber:'****1234',cardType:'Visa'},
{cardId:'card002',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,currentMonthSpend:3200,cardNumber:'****5678',cardType:'MasterCard'},
{cardId:'card003',creditLimit:75000,outstandingAmount:25000,availableCredit:50000,currentMonthSpend:12000,cardNumber:'****9012',cardType:'Amex'}
];
return $q.resolve(mockData);
};
return factory;
}]);
})();