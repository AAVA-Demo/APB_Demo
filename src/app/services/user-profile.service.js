(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
const self=this;
self.getUserCards=function(){
const deferred=$q.defer();
$http.get('/api/user/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();