(function(){
'use strict';
angular.module('analytics.module').service('CategoryService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
self.getCategories=function(){
var deferred=$q.defer();
var config={method:'GET',url:API_CONFIG.baseUrl+API_CONFIG.endpoints.categories};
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