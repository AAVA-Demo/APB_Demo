(function(){
'use strict';
angular.module('analytics.module').service('AnalyticsService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
self.getSpendingAnalytics=function(filters){
var deferred=$q.defer();
var params={};
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.cardId)params.cardId=filters.cardId;
var config={method:'GET',url:API_CONFIG.baseUrl+API_CONFIG.endpoints.analytics,params:params};
AuthService.attachToken(config);
$http(config).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();