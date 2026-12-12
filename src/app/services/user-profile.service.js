(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){const service=this;service.getUserProfile=function(){const deferred=$q.defer();$http.get(API_CONFIG.baseUrl+'/user/profile').then(function(response){deferred.resolve(response.data);},function(error){deferred.reject(error);});return deferred.promise;};}]);
})();