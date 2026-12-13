(function(){
'use strict';
angular.module('analyticsModule')
.factory('AnalyticsEngineFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.getCategorySummary=function(dateRange){
var deferred=$q.defer();
var summary=[
{category:'Food & Dining',totalSpend:12000,transactionCount:45,percentage:25,trend:'up'},
{category:'Fuel',totalSpend:8000,transactionCount:30,percentage:16.7,trend:'stable'},
{category:'Shopping',totalSpend:15000,transactionCount:50,percentage:31.25,trend:'up'},
{category:'Travel',totalSpend:5000,transactionCount:10,percentage:10.4,trend:'down'},
{category:'Entertainment',totalSpend:3000,transactionCount:15,percentage:6.25,trend:'stable'},
{category:'Utilities',totalSpend:2000,transactionCount:8,percentage:4.2,trend:'stable'},
{category:'Healthcare',totalSpend:1500,transactionCount:5,percentage:3.1,trend:'stable'},
{category:'Education',totalSpend:1000,transactionCount:3,percentage:2.1,trend:'stable'},
{category:'Miscellaneous',totalSpend:500,transactionCount:4,percentage:1,trend:'stable'}
];
deferred.resolve(summary);
return deferred.promise;
};
return factory;
}]);
})();