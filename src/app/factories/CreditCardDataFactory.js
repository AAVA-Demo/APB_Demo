(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.getAllCardsData=function(){
var deferred=$q.defer();
$http.get('/api/cards/summary',{cache:false}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData=[
{cardId:'card-001',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500},
{cardId:'card-002',creditLimit:30000,availableCredit:28000,outstandingBalance:2000,currentMonthSpend:1200},
{cardId:'card-003',creditLimit:75000,availableCredit:50000,outstandingBalance:25000,currentMonthSpend:12000},
{cardId:'card-004',creditLimit:20000,availableCredit:18000,outstandingBalance:2000,currentMonthSpend:900},
{cardId:'card-005',creditLimit:40000,availableCredit:30000,outstandingBalance:10000,currentMonthSpend:5500}
];
deferred.resolve(mockData);
});
return deferred.promise;
};
return factory;
}]);
})();