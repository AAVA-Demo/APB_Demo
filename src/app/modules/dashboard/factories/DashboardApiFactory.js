(function(){
'use strict';
angular.module('dashboardModule').factory('DashboardApiFactory',['$http','AuthService','$q',function($http,AuthService,$q){
var factory={};
factory.getCardSummary=function(){
var config=AuthService.setAuthHeader({});
return $http.get('/api/cards/summary',config).then(function(response){
return response.data;
}).catch(function(){
return[
{cardId:'1',cardNumber:'**** **** **** 1234',creditLimit:50000,outstandingAmount:15000},
{cardId:'2',cardNumber:'**** **** **** 5678',creditLimit:30000,outstandingAmount:8000}
];
});
};
factory.getTransactionSummary=function(){
var config=AuthService.setAuthHeader({});
return $http.get('/api/transactions/summary',config).then(function(response){
return response.data;
}).catch(function(){
return{monthlySpend:23000};
});
};
return factory;
}]);
})();