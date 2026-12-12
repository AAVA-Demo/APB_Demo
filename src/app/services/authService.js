(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$q','$window',function($q,$window){
const self=this;
self.validateUser=function(){
const deferred=$q.defer();
const token=$window.sessionStorage.getItem('authToken');
if(token){
deferred.resolve({userId:'user123',token:token});
}else{
$window.sessionStorage.setItem('authToken','mock-token-'+Date.now());
deferred.resolve({userId:'user123',token:$window.sessionStorage.getItem('authToken')});
}
return deferred.promise;
};
self.getAuthToken=function(){
return $window.sessionStorage.getItem('authToken');
};
}]);
})();