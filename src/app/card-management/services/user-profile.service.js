(function(){
'use strict';
angular.module('cardManagement').service('UserProfileService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var self=this;
self.getUserCardPortfolio=function(){
var deferred=$q.defer();
$http.get(API_ENDPOINTS.USER_CARDS).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();