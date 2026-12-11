(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;
self.getKPIs=function(userId){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/api/dashboard/kpis',{params:{userId:userId},timeout:API_CONFIG.timeout}).then(function(response){
if(response.data){
deferred.resolve(response.data);
}else{
deferred.reject('No KPI data');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);})();