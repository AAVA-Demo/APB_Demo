(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.verifyAuth=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(token){
$http.get('/api/auth/verify',{headers:{'Authorization':'Bearer '+token}}).then(function(response){
if(response.data.authenticated){
deferred.resolve({authenticated:true,token:token});
}else{
deferred.reject({authenticated:false});
}
},function(error){
deferred.reject(error);
});
}else{
var mockToken='mock-token-'+Date.now();
$window.sessionStorage.setItem('authToken',mockToken);
deferred.resolve({authenticated:true,token:mockToken});
}
return deferred.promise;
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();