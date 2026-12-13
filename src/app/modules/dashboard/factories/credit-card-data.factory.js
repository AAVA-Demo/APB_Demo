(function(){
'use strict';
angular.module('creditCardApp.dashboard').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const baseUrl='/api/cards';
const factory={};
factory.getAllCardsData=function(){
const deferred=$q.defer();
const mockData=[
{cardId:'CC001',cardNumber:'****1234',balance:1250.50,creditLimit:10000,currentMonthSpend:1250.50},
{cardId:'CC002',cardNumber:'****5678',balance:3400.75,creditLimit:15000,currentMonthSpend:3400.75},
{cardId:'CC003',cardNumber:'****9012',balance:500.00,creditLimit:5000,currentMonthSpend:500.00}
];
setTimeout(function(){
deferred.resolve(mockData);
},300);
return deferred.promise;
};
return factory;
}]);
})();