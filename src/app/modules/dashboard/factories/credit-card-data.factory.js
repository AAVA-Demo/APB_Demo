(function(){
'use strict';
angular.module('creditCardApp.dashboard')
.factory('CreditCardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var mockData=[
{cardId:'c1',cardType:'Visa',creditLimit:10000,availableCredit:7500,currentBalance:2500,monthlySpend:1200},
{cardId:'c2',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,currentBalance:3000,monthlySpend:800},
{cardId:'c3',cardType:'Amex',creditLimit:20000,availableCredit:18000,currentBalance:2000,monthlySpend:1500}
];
return{
getAllCardSummaries:function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockData);
},500);
return deferred.promise;
}
};
}]);
})();