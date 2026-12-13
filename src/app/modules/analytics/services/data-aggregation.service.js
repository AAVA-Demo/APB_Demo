(function(){
'use strict';
angular.module('creditCardApp.analytics')
.service('DataAggregationService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var mockCategoryData=[
{category:'Food & Dining',totalAmount:1250.50,transactionCount:45,percentage:0},
{category:'Fuel',totalAmount:320.75,transactionCount:12,percentage:0},
{category:'Shopping',totalAmount:890.00,transactionCount:23,percentage:0},
{category:'Travel',totalAmount:1500.00,transactionCount:8,percentage:0},
{category:'Entertainment',totalAmount:450.25,transactionCount:15,percentage:0},
{category:'Utilities',totalAmount:280.00,transactionCount:6,percentage:0},
{category:'Healthcare',totalAmount:175.50,transactionCount:4,percentage:0},
{category:'Education',totalAmount:600.00,transactionCount:3,percentage:0},
{category:'Miscellaneous',totalAmount:233.00,transactionCount:10,percentage:0}
];
this.getCategorySpending=function(dateRange){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCategoryData);
},600);
return deferred.promise;
};
}]);
})();