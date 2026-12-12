(function(){
'use strict';
angular.module('creditCardManagement')
.service('UserProfileService',['$http','$q',function($http,$q){
const self=this;
self.getUserProfile=function(userId){
const deferred=$q.defer();
$http.get('/api/users/'+userId).then(function(response){
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();