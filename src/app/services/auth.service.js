(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
const self=this;
self.validateSession=function(){
const deferred=$q.defer();
const token=$window.sessionStorage.getItem('authToken');
if(token){
$http.get('/api/auth/validate',{headers:{'Authorization':'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject('Session invalid');
});
}else{
deferred.reject('No token found');
}
return deferred.promise;
};
}]);
})();