(function(){
'use strict';
angular.module('creditCardApp')
.service('AuthenticationService',['$http','$window','$q',function($http,$window,$q){
const self=this;
self.login=function(credentials){
return $http.post('/api/auth/login',credentials).then(function(response){
if(response.data.token){
$window.sessionStorage.setItem('authToken',response.data.token);
}
return response.data;
});
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
self.isAuthenticated=function(){
return!!$window.sessionStorage.getItem('authToken');
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
}]);
})();