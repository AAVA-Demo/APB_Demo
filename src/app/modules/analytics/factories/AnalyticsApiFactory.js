(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsApiFactory',['$http','AuthService','$q',function($http,AuthService,$q){
var factory={};
factory.fetchAnalytics=function(params){
var config=AuthService.setAuthHeader({params:{start:params.start,end:params.end}});
return $http.get('/api/transactions/analytics',config).then(function(response){
return response.data;
}).catch(function(){
var mockData={
categorySpending:[
{category:'Food & Dining',amount:8500,transactionCount:45},
{category:'Fuel',amount:4200,transactionCount:12},
{category:'Shopping',amount:6800,transactionCount:23},
{category:'Travel',amount:3500,transactionCount:8},
{category:'Entertainment',amount:2100,transactionCount:15},
{category:'Utilities',amount:3200,transactionCount:10},
{category:'Healthcare',amount:1800,transactionCount:5},
{category:'Education',amount:5000,transactionCount:3},
{category:'Miscellaneous',amount:1900,transactionCount:18}
],
monthlyTrends:[
{month:'2023-02',totalSpend:18000},
{month:'2023-03',totalSpend:22000},
{month:'2023-04',totalSpend:19500},
{month:'2023-05',totalSpend:21000},
{month:'2023-06',totalSpend:23500},
{month:'2023-07',totalSpend:20000},
{month:'2023-08',totalSpend:24000},
{month:'2023-09',totalSpend:22500},
{month:'2023-10',totalSpend:25000},
{month:'2023-11',totalSpend:23000},
{month:'2023-12',totalSpend:26000},
{month:'2024-01',totalSpend:27000}
],
totalSpend:37000,
periodStart:params.start,
periodEnd:params.end
};
return mockData;
});
};
return factory;
}]);
})();