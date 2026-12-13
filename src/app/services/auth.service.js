(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q','ApiFactory',function($http,$window,$q,ApiFactory){
var self=this;
this.validateSession=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){
return $q.reject('No token found');
}
return ApiFactory.get('/auth/validate').then(function(data){
return token;
},function(error){
$window.localStorage.removeItem('authToken');
return $q.reject(error);
});
};
this.getToken=function(){
return $window.localStorage.getItem('authToken');
};
}]);
$http.defaults.headers.common['Authorization']=function(){
return 'Bearer '+($window.localStorage.getItem('authToken')||'');
};
})();