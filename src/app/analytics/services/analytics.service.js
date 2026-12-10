(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['$http','$q','API_CONFIG','AuthFactory',function($http,$q,API_CONFIG,AuthFactory){
this.getCategorySpending=function(startDate,endDate){
var params={startDate:startDate,endDate:endDate};
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.categorySpending,{params:params,headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
return response.data;
});
};
this.getMonthlyTrends=function(months){
var params={months:months||12};
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.monthlyTrends,{params:params,headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
return response.data;
});
};
}]);
})();