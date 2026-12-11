(function(){
'use strict';
angular.module('dashboard.module').factory('TransactionProcessingFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var API_BASE='/api';
var factory={};
factory.getMonthlySpend=function(userId){
var mockData={monthlySpend:45000};
return $q.resolve(mockData);
};
return factory;
}]);
})();