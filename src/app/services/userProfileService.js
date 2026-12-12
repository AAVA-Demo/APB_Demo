(function(){
'use strict';
angular.module('creditCardApp')
.service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getProfile=function(){
var deferred=$q.defer();
$http.get('/api/user/profile').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();