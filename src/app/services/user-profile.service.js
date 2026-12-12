(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
this.getUserCards=function(){
var deferred=$q.defer();
$http.get('/api/user/profile').then(function(response){
deferred.resolve(response.data.cardIds||[]);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();