(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','$q',function($http,$q){
var service={getUserProfile:getUserProfile};
return service;
function getUserProfile(userId){
var deferred=$q.defer();
$http.get('/api/user/profile?userId='+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();