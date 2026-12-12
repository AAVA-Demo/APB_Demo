(function(){
'use strict';
angular.module('dashboard.module').service('KpiAggregationService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
self.getKpis=function(){
var deferred=$q.defer();
var config={method:'GET',url:API_CONFIG.baseUrl+API_CONFIG.endpoints.kpis};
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