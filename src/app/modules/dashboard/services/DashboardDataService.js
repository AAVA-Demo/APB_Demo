(function(){
'use strict';
angular.module('dashboardModule').service('DashboardDataService',['$http','$q','API_CONFIG','AuthFactory',function($http,$q,API_CONFIG,AuthFactory){
const self=this;
self.getCardsSummary=function(){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards/summary',{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getTransactionAggregate=function(){
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/transactions/aggregate',{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();