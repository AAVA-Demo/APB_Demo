(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$http','$q','$cacheFactory','AuthService',function($http,$q,$cacheFactory,AuthService){
const API_BASE='/api/analytics';
const cache=$cacheFactory('analyticsCache');
this.getSpendingAnalytics=function(dateRange){
const userId=AuthService.getUserId();
const cacheKey='analytics_'+userId+'_'+(dateRange||'default');
const cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
const config=AuthService.setAuthHeader({params:{userId:userId,dateRange:dateRange}});
return $http.get(API_BASE+'/spending',config).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
}).catch(function(error){
const mockAnalytics={
userId:userId,
month:'2024-01',
totalSpend:12450.75,
categoryBreakdown:[
{category:'Food & Dining',amount:3200,percentage:25.7},
{category:'Fuel',amount:1800,percentage:14.5},
{category:'Shopping',amount:2800,percentage:22.5},
{category:'Travel',amount:1500,percentage:12},
{category:'Entertainment',amount:900,percentage:7.2},
{category:'Utilities',amount:650,percentage:5.2},
{category:'Healthcare',amount:800,percentage:6.4},
{category:'Education',amount:500,percentage:4},
{category:'Miscellaneous',amount:300.75,percentage:2.4}
],
monthlyTrend:[
{month:'2023-09',totalSpend:10200},
{month:'2023-10',totalSpend:11500},
{month:'2023-11',totalSpend:13200},
{month:'2023-12',totalSpend:14800},
{month:'2024-01',totalSpend:12450.75}
]
};
cache.put(cacheKey,mockAnalytics);
return $q.resolve(mockAnalytics);
});
};
}]);
})();